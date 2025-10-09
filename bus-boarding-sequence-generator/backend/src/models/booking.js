const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    bookingID: {
        type: Number,
        required: true,
        unique: true
    },
    seats: {
        type: [String],
        required: true
    }
});

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;