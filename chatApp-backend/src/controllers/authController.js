const User = require('../models/User'); // Modelimizi içeri aldık
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Bu email zaten kayıtlı!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: "Kullanıcı başarıyla oluşturuldu!" });
    } catch (error) {
        res.status(500).json({ message: "Sunucu hatası: " + error.message });
    }
};

module.exports = { register };

const jwt = require('jsonwebtoken'); // En üste ekle

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı!" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Hatalı şifre!" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ token, user: { _id: user._id, username: user.username, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: "Sunucu hatası: " + error.message });
    }
};

module.exports = { register, login }; 