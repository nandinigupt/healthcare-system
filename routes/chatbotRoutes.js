import express from "express";
import ChatMessage from "../models/ChatMessage.js";

const router = express.Router();

// AI-like response function
const getBotReply = (message) => {
  const text = message.toLowerCase();

  if (text.includes("volunteer"))
    return "You can become a volunteer by submitting the support form on our website.";

  if (text.includes("medical") || text.includes("help"))
    return "Please describe your medical issue in the support form. Our volunteers will contact you.";

  if (text.includes("free"))
    return "Yes, this healthcare support service is completely free.";

  if (text.includes("response") || text.includes("time"))
    return "Our team usually responds within 24–48 hours.";

  return "Thank you for reaching out. Please submit the form for personalized assistance.";
};

// POST chatbot message
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const reply = getBotReply(message);

    const chat = await ChatMessage.create({
      userMessage: message,
      botReply: reply,
    });

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
// GET chat summary (automation idea)
router.get("/summary", async (req, res) => {
  const chats = await ChatMessage.find();

  const totalChats = chats.length;

  const commonTopics = {
    volunteer: chats.filter(c => c.userMessage.toLowerCase().includes("volunteer")).length,
    medical: chats.filter(c => c.userMessage.toLowerCase().includes("help")).length,
    free: chats.filter(c => c.userMessage.toLowerCase().includes("free")).length,
  };

  res.json({
    totalChats,
    commonTopics,
    insight:
      "Most users are asking about medical help and volunteering, indicating high community engagement.",
  });
});

export default router;
