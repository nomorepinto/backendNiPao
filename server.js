const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

// Database Connection
mongoose.connect("mongodb://localhost:27017/labReservation")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Could not connect:", err));

// Routes
const userRoutes = require('./routes/userRoutes');
const labRoutes = require('./routes/labRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

app.use('/api/users', userRoutes);
app.use('/api/labs', labRoutes);
app.use('/api/reservations', reservationRoutes);

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
