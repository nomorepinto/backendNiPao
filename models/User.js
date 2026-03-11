const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    email: { type: String, required: true },
    username: { type: String, required: true },
    user: String,
    profilepic: String,
    bio: String,
    password: { type: String, required: true }
}, { collection: 'users' });


module.exports = mongoose.model('User', userSchema);
