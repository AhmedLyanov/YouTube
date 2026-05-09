const Video = require('../models/Video');

const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Файл не загружен' });
    }

    const { title, description } = req.body;

    const newVideo = new Video({
      title,
      description,
      fileUrl: `/uploads/videos/${req.file.filename}`,
      author: req.user.userId
    });

    await newVideo.save();

    res.status(201).json({
      message: 'Видео успешно загружено',
      video: newVideo
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ошибка загрузки видео' });
  }
};

const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().populate('author', 'username email');
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения видео' });
  }
};

module.exports = {
  uploadVideo,
  getAllVideos
};
