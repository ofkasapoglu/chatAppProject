const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/:conversationId', protect, messageController.getMessages);

router.post('/', protect, messageController.sendMessage);

module.exports = router;