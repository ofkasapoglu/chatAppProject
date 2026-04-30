const Message = require('../models/Message');

exports.sendMessage = async (req, res) => {
    try {
        const { conversationId, text, platform } = req.body;

        const newMessage = new Message({
            conversationId,
            senderId: req.user.id, 
            text,
            platform: platform || 'app',
            timestamp: Date.now()
        });

        const savedMessage = await newMessage.save();

        res.status(201).json(savedMessage);

    } catch (error) {
        console.error("Mesaj gönderilirken hata oluştu:", error);
        res.status(500).json({ 
            message: "Mesaj gönderilemedi, sunucu hatası.", 
            error: error.message 
        });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;

        const messages = await Message.find({ conversationId })
            .sort({ timestamp: 1 }); 

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Mesajlar getirilemedi.", error: error.message });
    }
};