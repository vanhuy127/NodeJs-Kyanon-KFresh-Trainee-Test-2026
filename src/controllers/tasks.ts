import { Request, Response } from "express";
import { fakeData } from "../fakeData/fakeData";

export const getTasks = async (req: Request, res: Response) => {
  res.status(200).json(fakeData);
};

export const getTaskById = async (req: Request, res: Response) => {
  const { id } = req.params;

  const task = fakeData.find((t) => t.id === parseInt(id));

  if (!task) {
    res.status(404).json({ message: "Task not found" });
  }

  res.status(200).json(task);
};

export const createTask = async (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title) {
    res.status(400).json({ message: "Title is required" });
    return;
  }

  const newTask = {
    id: fakeData.length + 1,
    title,
    completed: false,
  };

  fakeData.push(newTask);

  res.status(201).json(newTask);
};

export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  if (!title || completed === undefined) {
    res
      .status(400)
      .json({ message: "Title and completed status are required" });

    return;
  }

  const taskIndex = fakeData.findIndex((t) => t.id === parseInt(id));

  if (taskIndex === -1) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  fakeData[taskIndex] = {
    id: parseInt(id),
    title,
    completed,
  };

  res.status(200).json(fakeData[taskIndex]);
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;

  const taskIndex = fakeData.findIndex((t) => t.id === parseInt(id));

  if (taskIndex === -1) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  fakeData.splice(taskIndex, 1);

  res.status(204).send();
};
