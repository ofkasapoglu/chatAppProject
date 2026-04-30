const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    platform: { 
        type: String, 
        enum: ['whatsapp', 'instagram', 'facebook', 'app'], 
        required: true 
    },
    platformChatId: { type: String, required: true }, 
    lastMessage: {
        text: String,
        senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        timestamp: { type: Date, default: Date.now }
    }
}, { timestamps: true });

module.exports = mongoose.model('Conversation', conversationSchema);