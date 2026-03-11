const Laboratory = require('../models/Laboratory');

// @desc    Get all laboratories
// @route   GET /api/labs
const getAllLabs = async (req, res) => {
    try {
        const labs = await Laboratory.find();
        res.json(labs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Get a single lab by ID
// @route   GET /api/labs/:labId
const getLab = async (req, res) => {
    try {
        const lab = await Laboratory.findById(req.params.labId);

        if (!lab) {
            return res.status(404).json({ error: 'Laboratory not found' });
        }

        res.json(lab);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Create a new laboratory
// @route   POST /api/labs
const newLab = async (req, res) => {
    try {
        const lab = new Laboratory(req.body);
        const savedLab = await lab.save();
        res.status(201).json(savedLab);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// @desc    Delete a lab by ID
// @route   DELETE /api/labs/:labId
const deleteLab = async (req, res) => {
    try {
        const lab = await Laboratory.findByIdAndDelete(req.params.labId);

        if (!lab) {
            return res.status(404).json({ error: 'Laboratory not found' });
        }

        res.json({ message: 'Laboratory deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Edit/update a lab by ID
// @route   PUT /api/labs/:labId
const editLab = async (req, res) => {
    try {
        const lab = await Laboratory.findByIdAndUpdate(
            req.params.labId,
            req.body,
            { new: true, runValidators: true } // return updated doc & validate
        );

        if (!lab) {
            return res.status(404).json({ error: 'Laboratory not found' });
        }

        res.json(lab);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    getAllLabs,
    getLab,
    newLab,
    deleteLab,
    editLab
};
