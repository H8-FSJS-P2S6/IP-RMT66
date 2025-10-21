const express = require('express');
const router = express.Router();
const ChatbotController = require('../controllers/chatbotController');
const { auth } = require('../middlewares/auth');

router.post('/', auth, ChatbotController.ask);

module.exports = router;