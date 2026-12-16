// models/Booking.js
// One booking = one visitor reserving seats for one screening.
// This is the second collection: visitors create these records with the booking form.
var mongoose = require('mongoose');

var bookingSchema = new mongoose.Schema(
  {
    bookingCode: { type: String, required: true, unique: true },   // example: 'LUM-483920'
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    movieTitle: { type: String, required: true, trim: true },
    branch: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },            // example: '2026-12-08'
    format: { type: String, required: true, trim: true },          // example: 'IMAX'
    showtime: { type: String, required: true, trim: true },        // example: '7:30 PM'
    seats: {
      type: [String],
      validate: {
        validator: function (list) { return list.length > 0; },
        message: 'Choose at least one seat'
      }
    },
    totalEgp: { type: Number, required: true, min: 0 },
    customerName: { type: String, required: true, trim: true },
    customerEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email address is not valid']
    },
    customerPhone: { type: String, required: true, trim: true }
  },
  { timestamps: true, versionKey: false }
);

// Model name "Booking" -> collection name "bookings"
module.exports = mongoose.model('Booking', bookingSchema);
