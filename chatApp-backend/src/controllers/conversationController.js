const Conversation = require('../models/Conversation');

exports.getUserConversations = async (req, res) => {
    try {
        const conversations = await Conversation.find({
            participants: { $in: [req.user.id] }
        })
            .populate('participants', 'username email')
            .sort({ updatedAt: -1 });

        res.status(200).json(conversations);
    } catch (error) {
        res.status(500).json({ message: "Sohbetler getirilirken hata oluştu", error });
    }
};

exports.createConversation = async (req, res) => {
    try {
        const { receiverId, platform, platformChatId } = req.body;

        let conversation = await Conversation.findOne({
            participants: { $all: [req.user.id, receiverId] },
            platform: platform || 'app'
        });

        // 2. Yoksa yeni bir oda aç
        if (!conversation) {
            conversation = new Conversation({
                participants: [req.user.id, receiverId],
                platform: platform || 'app',
                platformChatId: platformChatId || 'internal'
            });
            await conversation.save();
        }

        const populatedConversation = await Conversation.findById(conversation._id)
            .populate('participants', 'username email');

        res.status(201).json(populatedConversation);
    } catch (error) {
        res.status(500).json({ message: "Sohbet oluşturulamadı", error });
    }
};