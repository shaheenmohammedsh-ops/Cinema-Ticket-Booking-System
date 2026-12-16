// server.js - Lumière Cinema (Phase 2)
// Express server + MongoDB (Mongoose). It also serves the frontend pages from ../frontend.
require('dotenv').config(); // reads backend/.env (if it exists) into process.env

var path = require('path');
var express = require('express');
var mongoose = require('mongoose');
var Movie = require('./models/Movie');
var Booking = require('./models/Booking');

// Where is the database? (use 127.0.0.1, not localhost)
var MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lumiereCinemaDB';
var PORT = process.env.PORT || 8081;

var app = express();
app.use(express.json()); // lets us read JSON sent in the request body (req.body)

// ===== Helpers =====

// The fields a movie is allowed to have (anything else sent by the client is ignored)
var MOVIE_FIELDS = [
  'title', 'shortTitle', 'genre', 'duration', 'rating', 'poster', 'synopsis',
  'releaseDate', 'language', 'subtitles', 'director', 'cast', 'formats',
  'featuredOnHome', 'halls'
];

function pickMovieFields(body) {
  var data = {};
  MOVIE_FIELDS.forEach(function (field) {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

// Makes text safe to use inside a regular expression (so "Spider-Man (2026)" cannot break it)
function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// One place that turns an error into a JSON answer:
// bad data -> 400, anything else (for example the database is down) -> 500
function sendError(res, err) {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: 'Database error: ' + err.message });
}

// ===== MOVIES =====

// GET all movies. Optional filters:
//   ?genre=Action   ?format=IMAX   ?search=dune   ?featuredOnly=true
app.get('/api/movies', async function (req, res) {
  try {
    var filter = {};
    var genre = req.query.genre;
    var format = req.query.format;
    var search = req.query.search;

    if (genre && genre !== 'All') {
      filter.genre = new RegExp('^' + escapeRegex(genre) + '$', 'i'); // not case sensitive
    }
    if (format && format !== 'All') {
      filter.formats = format; // matches when the formats list contains this value
    }
    if (req.query.featuredOnly === 'true') {
      filter.featuredOnHome = true;
    }
    if (search) {
      var words = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ title: words }, { genre: words }, { cast: words }];
    }

    // oldest first, so movies keep the same order as in the seed file
    var movies = await Movie.find(filter).sort({ _id: 1 });
    res.json(movies);
  } catch (err) {
    sendError(res, err);
  }
});

// GET one movie by its id
app.get('/api/movies/:id', async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid movie id' });
    }
    var movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    sendError(res, err);
  }
});

// POST add a new movie
app.post('/api/movies', async function (req, res) {
  try {
    var data = pickMovieFields(req.body);
    // The schema also checks this, but here we give one clear message
    if (!data.title || !data.genre || !data.duration || !data.rating || !data.poster || !data.synopsis) {
      return res.status(400).json({
        error: 'title, genre, duration, rating, poster and synopsis are required'
      });
    }
    var movie = await Movie.create(data);
    res.status(201).json(movie);
  } catch (err) {
    sendError(res, err);
  }
});

// PUT edit a movie (only the fields that are sent are changed)
app.put('/api/movies/:id', async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid movie id' });
    }
    var changes = pickMovieFields(req.body);
    // An empty halls list would erase every showtime (the pre-validate hook that
    // fills in default showtimes does not run on updates), so ignore it.
    if (Array.isArray(changes.halls) && changes.halls.length === 0) {
      delete changes.halls;
    }
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: 'Send at least one movie field to change' });
    }
    var updated = await Movie.findByIdAndUpdate(
      req.params.id,
      { $set: changes },
      { new: true, runValidators: true } // new: return the movie AFTER the change; runValidators: check the schema rules
    );
    if (!updated) return res.status(404).json({ error: 'Movie not found' });
    res.json(updated);
  } catch (err) {
    sendError(res, err);
  }
});

// DELETE a movie
app.delete('/api/movies/:id', async function (req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid movie id' });
    }
    var deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Movie not found' });
    res.json({ message: 'Movie deleted', movie: deleted });
  } catch (err) {
    sendError(res, err);
  }
});

// ===== BOOKINGS =====

// GET bookings (newest first). Optional filters:
//   ?customerEmail=   used by "Your Recent Reservations"
//   ?movieId= &branch= &format= &date= &showtime=   used by the seat map to find taken seats
app.get('/api/bookings', async function (req, res) {
  try {
    var filter = {};
    if (req.query.movieId) {
      if (!mongoose.isValidObjectId(req.query.movieId)) {
        return res.status(400).json({ error: 'Invalid movie id' });
      }
      filter.movieId = req.query.movieId;
    }
    if (req.query.customerEmail) filter.customerEmail = String(req.query.customerEmail).toLowerCase();
    if (req.query.branch) filter.branch = req.query.branch;
    if (req.query.format) filter.format = req.query.format;
    if (req.query.date) filter.date = req.query.date;
    if (req.query.showtime) filter.showtime = req.query.showtime;

    var bookings = await Booking.find(filter).sort({ _id: -1 });
    res.json(bookings);
  } catch (err) {
    sendError(res, err);
  }
});

// POST create a booking (this is the second collection)
app.post('/api/bookings', async function (req, res) {
  try {
    var b = req.body;

    // 1. every field of the booking form must be there
    var required = ['movieId', 'branch', 'date', 'format', 'showtime', 'seats',
                    'totalEgp', 'customerName', 'customerEmail', 'customerPhone'];
    var missing = required.filter(function (field) {
      return b[field] === undefined || b[field] === null || b[field] === '';
    });
    if (missing.length > 0) {
      return res.status(400).json({ error: 'Missing: ' + missing.join(', ') });
    }
    if (!Array.isArray(b.seats) || b.seats.length === 0) {
      return res.status(400).json({ error: 'seats must be a list with at least one seat' });
    }

    // 2. the movie must exist
    if (!mongoose.isValidObjectId(b.movieId)) {
      return res.status(400).json({ error: 'Invalid movie id' });
    }
    var movie = await Movie.findById(b.movieId);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });

    // 3. the seats must still be free for this screening
    var sameScreening = await Booking.find({
      movieId: b.movieId, branch: b.branch, date: b.date, showtime: b.showtime, format: b.format
    });
    var taken = [];
    sameScreening.forEach(function (old) {
      old.seats.forEach(function (seat) {
        if (b.seats.indexOf(seat) !== -1) taken.push(seat);
      });
    });
    if (taken.length > 0) {
      return res.status(400).json({ error: 'These seats are already booked: ' + taken.join(', ') });
    }

    // 4. make a booking code like LUM-483920 that no other booking has
    var code;
    do {
      code = 'LUM-' + Math.floor(100000 + Math.random() * 900000);
    } while (await Booking.exists({ bookingCode: code }));

    var booking = await Booking.create({
      bookingCode: code,
      movieId: movie._id,
      movieTitle: movie.title, // taken from the database, not from the browser
      branch: b.branch,
      date: b.date,
      format: b.format,
      showtime: b.showtime,
      seats: b.seats,
      totalEgp: b.totalEgp,
      customerName: b.customerName,
      customerEmail: b.customerEmail,
      customerPhone: b.customerPhone
    });
    res.status(201).json(booking);
  } catch (err) {
    sendError(res, err);
  }
});

// ===== Errors and static files =====

// Any other /api/... address does not exist
app.use('/api', function (req, res) {
  res.status(404).json({ error: 'API route not found' });
});

// Broken JSON in the request body -> 400 (instead of an HTML error page)
app.use(function (err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }
  next(err);
});

// Serve the Phase 1 pages: http://localhost:8081 opens index.html
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ===== START: connect to MongoDB FIRST, then listen =====
async function start() {
  try {
    // give up after 5 seconds (the default is 30) if MongoDB is not reachable
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB:', MONGO_URI);
    app.listen(PORT, function () {
      console.log('Server running at http://localhost:' + PORT);
    });
  } catch (err) {
    console.log('Could not connect to MongoDB. Is the MongoDB service running?');
    console.log(err.message);
  }
}

start();
