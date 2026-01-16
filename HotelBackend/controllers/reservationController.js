const Reservation = require('../models/reservationModel');

exports.createReservation = async (req, res) => {
    try {
        const newReservation = await Reservation.create(req.body);

        res.status(201).json({
            status: 'success',
            data: {
                reservation: newReservation
            }
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
};