import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from "@/controllers/tasks";
import express from "express";

const taskRouter = express.Router();

taskRouter.post("/tasks", createTask);

taskRouter.get("/tasks", getTasks);

taskRouter.get("/tasks/:id", getTaskById);

taskRouter.put("/tasks/:id", updateTask);

taskRouter.delete("/tasks/:id", deleteTask);

export default taskRouter;
