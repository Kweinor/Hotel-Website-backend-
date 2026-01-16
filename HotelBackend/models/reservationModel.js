const mongoose = require('mongoose');

const Reserve = new mongoose.Schema({
  guestName: { type: String, required: true },
  room: { type: String, required: true },
  country: { type: String },
  phoneNumber: { type: String },
  email: { type: String, required: true },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  capacity: { type: Number },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Check Out', 'Checked In', 'Cancelled'],
    default: 'Pending'
  }
});

const Reservation = mongoose.model('Reservation', Reserve);

module.exports = Reservation;