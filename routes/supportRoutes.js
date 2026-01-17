import express from "express";
import SupportRequest from "../models/SupportRequest.js";

const router = express.Router();

// POST support request
router.post("/", async (req, res) => {
  try {
    const { name, email, role, message } = req.body;

    const newRequest = await SupportRequest.create({
      name,
      email,
      role,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Request submitted successfully",
      data: newRequest,
      autoReply:
        "Thanks for reaching out! Our healthcare volunteers will contact you within 24–48 hours.",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
