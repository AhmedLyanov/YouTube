const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { getProfile, getUsers } = require('../controllers/userController');

const router = express.Router();

router.get('/profile', authenticateToken, getProfile);
router.get('/users', authenticateToken, getUsers);

module.exports = router;