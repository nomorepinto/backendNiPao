const mongoose = require('mongoose');

const laboratorySchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    labname: { type: String, required: true },
    building: String,
    totalseats: Number
}, { collection: 'laboratories' });

module.exports = mongoose.model('Laboratory', laboratorySchema);
