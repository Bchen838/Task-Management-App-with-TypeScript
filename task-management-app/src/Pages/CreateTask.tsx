import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useAuth0 } from "@auth0/auth0-react";
import type { Task } from "../models/Task.model";
import { useTasks } from "../context/useTasks";

type TaskStatus = "todo" | "in-progress" | "done";

interface FormErrors {
  title?: string;
  description?: string;
  general?: string;
}

const CreateTask = () => {
  const { isAuthenticated } = useAuth0();
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [errors, setErrors] = useState<FormErrors>({});

  if (!isAuthenticated) {
    return (
      <Container className="py-4">
        <h1>Unauthorized</h1>
        <p>Please log in first.</p>
        <Link to="/">Back to Dashboard</Link>
      </Container>
    );
  }

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required.";
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters long.";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required.";
    } else if (description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters long.";
    }

    return newErrors;
  };

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status,
      completed: status === "done",
      createdAt: new Date().toISOString(),
    };

    addTask(newTask);
    setErrors({});
    navigate("/");
  };

  return (
    <Container className="py-4">
      <h1>Create Task</h1>
      <Link to="/">Back to Dashboard</Link>

      <Form className="mt-3" onSubmit={handleSubmit}>
        {errors.general && <p className="text-danger">{errors.general}</p>}

        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            placeholder="Enter task title"
            onChange={(e) => setTitle(e.target.value)}
            isInvalid={!!errors.title}
          />
          <Form.Control.Feedback type="invalid">
            {errors.title}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={description}
            placeholder="Enter task description"
            onChange={(e) => setDescription(e.target.value)}
            isInvalid={!!errors.description}
          />
          <Form.Control.Feedback type="invalid">
            {errors.description}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Status</Form.Label>
          <Form.Select
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          >
            <option value="todo">todo</option>
            <option value="in-progress">in-progress</option>
            <option value="done">done</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit">Save Task</Button>
      </Form>
    </Container>
  );
};

export default CreateTask;