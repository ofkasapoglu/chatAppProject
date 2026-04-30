require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db.js');
const authRoutes = require('./src/routes/authRoutes');
const conversationRoutes = require('./src/routes/conversationRoutes');
const messageRoutes = require('./src/routes/messageRoutes');

const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);

app.use('/api/conversations', conversationRoutes);

app.use('/api/messages', messageRoutes);

app.get("/", (req, res) => {
  res.send("API çalışıyor 🚀");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server çalışıyor: http://0.0.0.0:3000");
});