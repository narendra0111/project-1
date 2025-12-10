// src/routes/newsletterRoutes.js
import express from "express";
import { Subscriber } from "../models/Subscriber.js";

const router = express.Router();

/**
 * POST /api/newsletter
 * Public – add email to subscribers list
 * Body: { email }
 */
router.post("/", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    // Normalize email
    const normalizedEmail = String(email).trim().toLowerCase();

    // Check if already subscribed
    const existing = await Subscriber.findOne({ email: normalizedEmail });
    if (existing) {
      // we can return 200 so frontend treats it as success
      return res.status(200).json({ message: "Already subscribed." });
    }

    const subscriber = await Subscriber.create({ email: normalizedEmail });

    res.status(201).json({
      message: "Subscribed successfully.",
      data: subscriber,
    });
  } catch (error) {
    console.error("Error subscribing to newsletter:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to subscribe." });
  }
});

/**
 * GET /api/newsletter
 * Admin – list all subscribers
 */
router.get("/", async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subscribers);
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    res.status(500).json({ message: "Failed to fetch subscribers." });
  }
});

export default router;
