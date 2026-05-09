const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { uploadVideo, getAllVideos } = require('../controllers/videoController');

router.post('/upload', authenticateToken, upload.single('video'), uploadVideo);
router.get('/', getAllVideos);

module.exports = router;
