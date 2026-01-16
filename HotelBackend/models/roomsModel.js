const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A room must have a number'],
        
    },
    type: {
        type: String,
       // required: [true, 'A room must have a type']
    },
    price: {
        type: Number,
        required: [true, 'A room must have a price']
    },
    status: {
        type: String,
        enum: ['Available', 'Booked', 'Maintenance'],
        default: 'Available',
       
    },
    amenities: [String],
    createdAt: {
        type: Date,
        default: Date.now
    },
    description: String,
    images: [String],
    bookedAt: Date,
     bookedBy: String,
    bookedUntil: Date
    
});

const Room = mongoose.model('Room', roomSchema);

module.exports = Room;