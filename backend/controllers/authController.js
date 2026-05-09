const bcrypt = require('bcrypt');
const User = require('../models/User');
const { generateToken } = require('../middleware/auth');
const logger = require('../config/logger'); 

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    logger.info('Попытка регистрации', { email, username });

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      logger.warn('Пользователь уже существует', { email, username });
      return res.status(400).json({
        message: "Пользователь с таким email или username уже существует",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    const token = generateToken(newUser);

    logger.info('Пользователь успешно зарегистрирован', { 
      userId: newUser._id, 
      email: newUser.email 
    });

    res.status(201).json({
      message: "Пользователь успешно создан",
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    logger.error('Ошибка при регистрации:', {
      message: error.message,
      stack: error.stack,
      email: req.body.email
    });
    
    res.status(500).json({ message: "Ошибка сервера" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    logger.info('Попытка входа', { email });

    const user = await User.findOne({ email });
    if (!user) {
      logger.warn('Пользователь не найден при входе', { email });
      return res.status(401).json({ message: "Неверные учетные данные" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      logger.warn('Неверный пароль', { email });
      return res.status(401).json({ message: "Неверные учетные данные" });
    }

    const token = generateToken(user);

    logger.info('Успешный вход', { 
      userId: user._id, 
      email: user.email 
    });

    res.json({
      message: "Успешный вход",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    logger.error('Ошибка при входе:', {
      message: error.message,
      stack: error.stack,
      email: req.body.email
    });
    
    res.status(500).json({ message: "Ошибка сервера" });
  }
};

module.exports = { register, login };