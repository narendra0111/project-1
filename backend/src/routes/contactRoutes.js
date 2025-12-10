// src/routes/contactRoutes.js
import express from "express";
import { Contact } from "../models/Contact.js";

const router = express.Router();

/**
 * POST /api/contact
 * Public – save contact form submission
 * Body: { fullName, email, mobile, city }
 */
router.post("/", async (req, res) => {
  try {
    const { fullName, email, mobile, city } = req.body;

    if (!fullName || !email || !mobile || !city) {
      return res.status(400).json({
        message: "Full name, email, mobile, and city are required.",
      });
    }

    const contact = await Contact.create({
      fullName,
      email,
      mobile,
      city,
    });

    res.status(201).json({
      message: "Contact form submitted successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Error saving contact:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to submit contact form." });
  }
});

/**
 * GET /api/contact
 * Admin – list all contact submissions (for admin panel)
 */
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ message: "Failed to fetch contact forms." });
  }
});

export default router;
