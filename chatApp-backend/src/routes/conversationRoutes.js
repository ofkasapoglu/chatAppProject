const express = require('express');
const router = express.Router();
const conversationController = require('../controllers/conversationController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, conversationController.createConversation); 

router.get('/', protect, conversationController.getUserConversations);

module.exports = router;