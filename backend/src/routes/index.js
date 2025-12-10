// src/routes/index.js
import express from "express";
import projectRoutes from "./projectRoutes.js";
import clientRoutes from "./clientRoutes.js";
import contactRoutes from "./contactRoutes.js";
import newsletterRoutes from "./newsletterRoutes.js";

const router = express.Router();

// /api/projects
router.use("/projects", projectRoutes);

// /api/clients
router.use("/clients", clientRoutes);

// /api/contact
router.use("/contact", contactRoutes);

// /api/newsletter
router.use("/newsletter", newsletterRoutes);

export default router;
