const express = require('express');
const router = express.Router();
const {
    getAllReservations,
    getAllUserReservations,
    deleteReservationsByUser,
    getReservationByID,
    newReservation,
    deleteReservation,
    editReservation,
    getReservationsByLabAndDate
} = require('../controllers/reservationController');

// GET /api/reservations - Get all reservations
router.get('/', getAllReservations);

// GET /api/reservations/user/:userId - Get all reservations for a user
router.get('/user/:userId', getAllUserReservations);

// DELETE /api/reservations/user/:userId - Delete all reservations for a user
router.delete('/user/:userId', deleteReservationsByUser);

// GET /api/reservations/lab/:labId/date/:date - Get reservations by lab and date
router.get('/lab/:labId/date/:date', getReservationsByLabAndDate);

// GET /api/reservations/:reservationId - Get single reservation
router.get('/:reservationId', getReservationByID);

// POST /api/reservations - Create new reservation
router.post('/', newReservation);

// DELETE /api/reservations/:reservationId - Delete reservation
router.delete('/:reservationId', deleteReservation);

// PUT /api/reservations/:reservationId - Edit reservation
router.put('/:reservationId', editReservation);

module.exports = router;
