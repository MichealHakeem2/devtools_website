const mongoose = require('mongoose');

const GuestSessionSchema = new mongoose.Schema({
  guestId: { type: String, required: true, unique: true },
  ip: { type: String, required: true },
  lastToolUsed: { type: String, default: 'Home' },
  lastVisitAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('GuestSession', GuestSessionSchema);
