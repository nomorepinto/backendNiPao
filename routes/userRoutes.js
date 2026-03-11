const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getUser,
    newUser,
    deleteUser,
    editUser
} = require('../controllers/userController');

// GET /api/users - Get all users
router.get('/', getAllUsers);

// GET /api/users/:userId - Get single user
router.get('/:userId', getUser);

// POST /api/users - Create new user
router.post('/', newUser);

// DELETE /api/users/:userId - Delete user
router.delete('/:userId', deleteUser);

// PUT /api/users/:userId - Edit user
router.put('/:userId', editUser);

module.exports = router;
