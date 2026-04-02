import { createContext } from "react";
import type { Task } from "../models/Task.model";

export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updatedTask: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);