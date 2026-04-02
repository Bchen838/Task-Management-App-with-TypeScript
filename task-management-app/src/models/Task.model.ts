export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "done";
  completed: boolean;
  createdAt: string;
}

export interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}