import express, { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware";
import Project from "../models/Project";

// Create project
export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user?._id,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Error creating project:", error });
  }
};

// Get all projects for logged-in user
export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const projects = await Project.find({ owner: req.user._id });
    res.status(201).json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error getting projects:", error });
  }
};
