import express, { Application, Response, Request } from "express";
import dotenv from "dotenv";
import connectDB from "./config/db";

import authRoutes from "./routes/authRoutes";
import testRoutes from "./routes/testRoutes";
import projectRoutes from "./routes/projectRoutes";
import taskRoutes from "./routes/taskRoutes";

dotenv.config();

// connect
connectDB();

const app: Application = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

// Test Route
app.get("/", (req: Request, res: Response) => {
  res.send("API is running...");
});

// Port
const PORT = process.env.PORT || 5000;

// Start app
app.listen(PORT, () => console.log(`App running on port ${PORT}`));
