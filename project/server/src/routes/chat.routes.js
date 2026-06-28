const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat.controller');

// POST /api/chat/send
router.post('/send', chatController.sendMessage);

// GET /api/chat/history
router.get('/history', chatController.getHistory);

module.exports = router;
