const LabReservation = require('../models/LabReservation');

// @desc    Get all reservations
// @route   GET /api/reservations
const getAllReservations = async (req, res) => {
    try {
        const reservations = await LabReservation.find()
            .populate('userid', 'username email')   // populate user ref
            .populate('labid', 'labname building');  // populate lab ref
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Get all reservations for a specific user
// @route   GET /api/reservations/user/:userId
const getAllUserReservations = async (req, res) => {
    try {
        const reservations = await LabReservation.find({ userid: req.params.userId })
            .populate('labid', 'labname building');
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Delete all reservations for a specific user
// @route   DELETE /api/reservations/user/:userId
const deleteReservationsByUser = async (req, res) => {
    try {
        const result = await LabReservation.deleteMany({ userid: req.params.userId });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'No reservations found for this user' });
        }

        res.json({ message: `Deleted ${result.deletedCount} reservation(s)` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Get a single reservation by ID
// @route   GET /api/reservations/:reservationId
const getReservationByID = async (req, res) => {
    try {
        const reservation = await LabReservation.findById(req.params.reservationId)
            .populate('userid', 'username email')
            .populate('labid', 'labname building');

        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }

        res.json(reservation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Create a new reservation
// @route   POST /api/reservations
const newReservation = async (req, res) => {
    try {
        const reservation = new LabReservation(req.body);
        const savedReservation = await reservation.save();
        res.status(201).json(savedReservation);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// @desc    Delete a reservation by ID
// @route   DELETE /api/reservations/:reservationId
const deleteReservation = async (req, res) => {
    try {
        const reservation = await LabReservation.findByIdAndDelete(req.params.reservationId);

        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }

        res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Edit/update a reservation by ID
// @route   PUT /api/reservations/:reservationId
const editReservation = async (req, res) => {
    try {
        const reservation = await LabReservation.findByIdAndUpdate(
            req.params.reservationId,
            req.body,
            { new: true, runValidators: true } // return updated doc & validate
        );

        if (!reservation) {
            return res.status(404).json({ error: 'Reservation not found' });
        }

        res.json(reservation);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// @desc    Get all reservations for a specific lab on a specific date
// @route   GET /api/reservations/lab/:labId/date/:date
const getReservationsByLabAndDate = async (req, res) => {
    try {
        // Parse the date param and create a range for the full day
        const targetDate = new Date(req.params.date);
        const nextDay = new Date(targetDate);
        nextDay.setDate(nextDay.getDate() + 1);

        const reservations = await LabReservation.find({
            labid: req.params.labId,
            date: { $gte: targetDate, $lt: nextDay }
        }).populate('userid', 'username email');

        res.json(reservations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllReservations,
    getAllUserReservations,
    deleteReservationsByUser,
    getReservationByID,
    newReservation,
    deleteReservation,
    editReservation,
    getReservationsByLabAndDate
};
