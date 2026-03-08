import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Could not connect:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const testSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
    // Add whatever fields you need
}, { collection: 'test' }); // Explicitly specify collection name



const Test = mongoose.model('Test', testSchema);

app.post('/api/test/post', async (req, res) => {
    try {
        // Hardcoded data
        const hardcodedData = {
            name: "John Doe",
            email: "john@example.com",
            age: 25
        };

        const newItem = new Test(hardcodedData);
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// GET endpoint to retrieve all data
app.get('/api/test/get', async (req, res) => {
    try {
        const items = await Test.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});