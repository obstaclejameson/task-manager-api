import express from "express";
import { protect } from "../middlewares/authMiddleware";
import { createProject, getProjects } from "../controllers/projectController";

const router = express.Router();

router.post("/", protect, createProject);
router.get("/", protect, getProjects);

export default router;
