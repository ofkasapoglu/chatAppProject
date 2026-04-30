const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

const {protect} = require('../middlewares/authMiddleware');

router.get('/profile', protect, (req, res) => {
    res.status(200).json({ message: "Hoş geldin! Burası sadece üyelere özel.", userId: req.user.id });
});

// POST isteği ile kayıt ol
router.post('/register', register);
router.post('/login', login);

module.exports = router;