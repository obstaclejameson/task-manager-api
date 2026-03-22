import express from "express";
import { protect } from "../middlewares/authMiddleware";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../controllers/taskController";

const router = express.Router();

router.post("/", protect, createTask);
router.get("/:projectId", protect, getTasks);
router.put("/:taskId", protect, updateTask);
router.delete("/:taskId", protect, deleteTask);

export default router;
