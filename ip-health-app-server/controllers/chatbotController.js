const { askOpenAI } = require('../helpers/openai');

class ChatbotController {
  static async ask(req, res, next) {
    try {
      const { message } = req.body;
      if (!message) throw { status: 400, message: "Message is required" };

      const reply = await askOpenAI(message);

      res.json({ reply });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = ChatbotController;