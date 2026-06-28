const Chat = require('../models/Chat');

// Simple rule-based reply generator. No external AI APIs.
function generateReply(message) {
  const text = message.toLowerCase();

  if (text.includes('hello')) {
    return 'Hello! How can I help you?';
  }
  if (text.includes('price')) {
    return 'I can help you with pricing info.';
  }
  if (text.includes('help')) {
    return 'Sure, tell me your issue.';
  }
  return "I'm a simple bot. Please clarify your request.";
}

// POST /api/chat/send
exports.sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'message is required and must be a non-empty string.' });
    }

    const replyText = generateReply(message);
    const reply = `AI: ${replyText}`;

    const chat = await Chat.create({ message, reply });

    return res.status(200).json({ reply, chat });
  } catch (error) {
    next(error);
  }
};

// GET /api/chat/history
exports.getHistory = async (req, res, next) => {
  try {
    const chats = await Chat.find().sort({ timestamp: -1 }).limit(100);
    return res.status(200).json(chats);
  } catch (error) {
    next(error);
  }
};
