import express, { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import Project from "../models/Project";
import Task from "../models/Task";

// create Task
export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, projectId } = req.body;

    // confirm project ownership
    const project = await Project.findById(projectId);
    if (!project || project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Create Task
    const task = Task.create({
      name,
      description,
      project: projectId,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Error inserting task:", error });
  }
};

// Get Tasks by Project
export const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    const { projectId } = req.params;
    // Check project ownership
    const project = await Project.findById(projectId);
    if (!project || project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not Authorized" });
    }

    const tasks = await Task.find({ project: projectId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching task", error });
  }
};

// Update task
export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    const { taskId } = req.params;

    // Confirm task ownership
    const task = await Task.findById(taskId).populate("project");
    if (
      !task ||
      (task.project as any).owner.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not Authorized" });
    }

    // Update task
    // const updatedTask = await Task.findByIdAndUpdate(taskId, req.body, {
    //   new: true,
    // });

    Object.assign(task, req.body);
    const updatedTask = await task.save();

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Error updating task:", error });
  }
};

// Delete task
export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    const { taskId } = req.params;
    // confirm task ownership
    const task = await Task.findById(taskId).populate("project");
    if (
      !task ||
      (task.project as any).owner.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not Authorized" });
    }

    // Delete
    const deletedTask = await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task:", error });
  }
};
