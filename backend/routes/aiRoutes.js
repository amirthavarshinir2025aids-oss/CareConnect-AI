
const express = require("express");
const { getAIResponse } = require("../services/aiService");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    const reply = await getAIResponse(message.trim());

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      success: false,
      message: "AI assistant is temporarily unavailable.",
    });
  }
});

module.exports = router;
