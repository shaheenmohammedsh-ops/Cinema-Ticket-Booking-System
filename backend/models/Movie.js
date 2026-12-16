// models/Movie.js
// A SCHEMA describes the shape of ONE movie document.
// A MODEL is the tool we use in server.js to talk to the "movies" collection.
// The field names are the same ones the Phase 1 frontend already used, so the pages keep working.
var mongoose = require('mongoose');

// One cinema branch and its showtimes, for example:
// { branch: 'Mall of Egypt', formats: { IMAX: ['1:00 PM', '4:30 PM'], Standard: ['12:30 PM'] } }
var hallSchema = new mongoose.Schema(
  {
    branch: { type: String, required: true, trim: true },
    formats: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { _id: false }
);

var movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    shortTitle: {
      type: String,
      trim: true,
      default: function () { return this.title; } // if no short title is given, use the title
    },
    genre: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },   // example: '155 min'
    rating: { type: String, required: true, trim: true },     // example: '12+'
    poster: { type: String, required: true, trim: true },     // image address
    synopsis: { type: String, required: true, trim: true },
    releaseDate: { type: String, default: '', trim: true },
    language: { type: String, default: 'English', trim: true },
    subtitles: { type: String, default: 'Arabic', trim: true },
    director: { type: String, default: '', trim: true },
    cast: { type: [String], default: [] },
    formats: { type: [String], default: ['Standard'] },
    featuredOnHome: { type: Boolean, default: false },        // true = shown on the landing page
    halls: { type: [hallSchema], default: [] }
  },
  {
    timestamps: true,      // adds createdAt and updatedAt
    versionKey: false,     // hides the __v field
    toJSON: { virtuals: true } // the JSON also contains "id" (the same value as _id), used by the frontend
  }
);

// A movie added from the Manage page has no showtimes yet.
// Give it three default showtimes for every branch and format, so it can be booked.
var BRANCHES = ['City Centre Alexandria', 'Mall of Egypt', 'City Centre Almaza'];
var DEFAULT_TIMES = ['3:00 PM', '7:00 PM', '10:30 PM'];

movieSchema.pre('validate', function () {
  if (this.halls.length === 0) {
    var formats = this.formats.length ? this.formats : ['Standard'];
    this.halls = BRANCHES.map(function (branch) {
      var byFormat = {};
      formats.forEach(function (format) { byFormat[format] = DEFAULT_TIMES.slice(); });
      return { branch: branch, formats: byFormat };
    });
  }
});

// Model name "Movie" -> collection name "movies"
module.exports = mongoose.model('Movie', movieSchema);
