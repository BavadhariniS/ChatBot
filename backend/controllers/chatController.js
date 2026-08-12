const { getAIResponse } = require("../services/aiService");

const chat = async (req, res) => {
  try {
    console.log("📩 Message received:", req.body.message);

    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    console.log("🤖 Calling AI...");

    const response = await getAIResponse(message);

    console.log("✅ AI response:", response);

    res.json({
      response: response,
    });
  } catch (error) {
    console.error("❌ AI ERROR:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = { chat };