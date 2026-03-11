const mongoose = require('mongoose');

const labReservationSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    userid: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    labid: { type: mongoose.Schema.Types.ObjectId, ref: 'Laboratory' },
    seatNumber: Number,
    date: Date,
    starttime: String,
    endtime: String,
    isanonymous: Boolean
}, { collection: 'reservations' });

module.exports = mongoose.model('LabReservation', labReservationSchema);
