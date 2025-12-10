// src/routes/projectRoutes.js
import express from "express";
import { Project } from "../models/Project.js";

const router = express.Router();

/**
 * GET /api/projects
 * Public – list all projects
 */
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).json({ message: "Failed to fetch projects." });
  }
});

/**
 * POST /api/projects
 * Admin – create new project
 * Body: { name, description, imageUrl? }
 */
router.post("/", async (req, res) => {
  try {
    const { name, description, imageUrl } = req.body;

    if (!name || !description) {
      return res
        .status(400)
        .json({ message: "Name and description are required." });
    }

    const project = await Project.create({ name, description, imageUrl });

    res.status(201).json(project);
  } catch (error) {
    console.error("Error creating project:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to create project." });
  }
});

/**
 * PUT /api/projects/:id
 * Admin – update existing project
 * Body: { name, description, imageUrl? }
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, imageUrl } = req.body;

    if (!name || !description) {
      return res
        .status(400)
        .json({ message: "Name and description are required." });
    }

    const project = await Project.findByIdAndUpdate(
      id,
      { name, description, imageUrl },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json(project);
  } catch (error) {
    console.error("Error updating project:", error);

    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid project ID." });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: "Failed to update project." });
  }
});

/**
 * DELETE /api/projects/:id
 * Admin – delete project
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({ message: "Project not found." });
    }

    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    console.error("Error deleting project:", error);

    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid project ID." });
    }

    res.status(500).json({ message: "Failed to delete project." });
  }
});

export default router;
