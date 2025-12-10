// src/routes/clientRoutes.js
import express from "express";
import { Client } from "../models/Client.js";

const router = express.Router();

/**
 * GET /api/clients
 * Public – list all clients (for Happy Clients section)
 */
router.get("/", async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    console.error("Error fetching clients:", error);
    res.status(500).json({ message: "Failed to fetch clients." });
  }
});

/**
 * POST /api/clients
 * Admin – create new client
 * Body: { name, designation, description, imageUrl? }
 */
router.post("/", async (req, res) => {
  try {
    const { name, designation, description, imageUrl } = req.body;

    if (!name || !designation || !description) {
      return res.status(400).json({
        message: "Name, designation, and description are required.",
      });
    }

    const client = await Client.create({
      name,
      designation,
      description,
      imageUrl,
    });

    res.status(201).json(client);
  } catch (error) {
    console.error("Error creating client:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to create client." });
  }
});

/**
 * PUT /api/clients/:id
 * Admin – update existing client
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, designation, description, imageUrl } = req.body;

    if (!name || !designation || !description) {
      return res.status(400).json({
        message: "Name, designation, and description are required.",
      });
    }

    const client = await Client.findByIdAndUpdate(
      id,
      { name, designation, description, imageUrl },
      { new: true, runValidators: true }
    );

    if (!client) {
      return res.status(404).json({ message: "Client not found." });
    }

    res.json(client);
  } catch (error) {
    console.error("Error updating client:", error);

    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid client ID." });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update client." });
  }
});

/**
 * DELETE /api/clients/:id
 * Admin – delete client
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const client = await Client.findByIdAndDelete(id);

    if (!client) {
      return res.status(404).json({ message: "Client not found." });
    }

    res.json({ message: "Client deleted successfully." });
  } catch (error) {
    console.error("Error deleting client:", error);

    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid client ID." });
    }

    res.status(500).json({ message: "Failed to delete client." });
  }
});

export default router;
