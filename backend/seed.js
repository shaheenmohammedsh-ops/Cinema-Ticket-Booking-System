// seed.js
// Fills the database with the movies from data.js. Run it with: npm run seed
// WARNING: it first EMPTIES the movies and bookings collections, so running it
// again resets the database to the original movies.
require('dotenv').config();

var mongoose = require('mongoose');
var Movie = require('./models/Movie');
var Booking = require('./models/Booking');
var movies = require('./data.js');

// Same address as server.js
var MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lumiereCinemaDB';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB');

    // 1. Empty the collections so we do not get duplicates if we run this twice.
    //    Old bookings point to old movie ids, so they are removed as well.
    var removedMovies = await Movie.deleteMany({});
    var removedBookings = await Booking.deleteMany({});
    console.log('Removed old movies:', removedMovies.deletedCount);
    console.log('Removed old bookings:', removedBookings.deletedCount);

    // 2. Insert all the movies in ONE request
    var inserted = await Movie.insertMany(movies);
    console.log('Inserted movies:', inserted.length);
  } catch (err) {
    console.log('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect(); // close the connection so the script ends
  }
}

seed();
