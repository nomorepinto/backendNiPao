const express = require('express');
const router = express.Router();
const {
    getAllLabs,
    getLab,
    newLab,
    deleteLab,
    editLab
} = require('../controllers/labController');

// GET /api/labs - Get all labs
router.get('/', getAllLabs);

// GET /api/labs/:labId - Get single lab
router.get('/:labId', getLab);

// POST /api/labs - Create new lab
router.post('/', newLab);

// DELETE /api/labs/:labId - Delete lab
router.delete('/:labId', deleteLab);

// PUT /api/labs/:labId - Edit lab
router.put('/:labId', editLab);

module.exports = router;
