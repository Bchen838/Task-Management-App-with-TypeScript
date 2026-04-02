import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useAuth0 } from "@auth0/auth0-react";
import { useTasks } from "../context/useTasks";

type TaskStatus = "todo" | "in-progress" | "done";

interface FormErrors {
  title?: string;
  description?: string;
  general?: string;
}

const EditTask = () => {
  const { isAuthenticated } = useAuth0();
  const { id } = useParams();
  const { getTaskById, updateTask } = useTasks();
  const navigate = useNavigate();

  const task = id ? getTaskById(id) : undefined;

  const [errors, setErrors] = useState<FormErrors>({});
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo");

  if (!isAuthenticated) {
    return (
      <Container className="py-4">
        <h1>Unauthorized</h1>
        <p>Please log in first.</p>
        <Link to="/">Back to Dashboard</Link>
      </Container>
    );
  }

  if (!task) {
    return (
      <Container className="py-4">
        <h1>Task Not Found</h1>
        <p>The task you are trying to edit does not exist.</p>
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

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      status,
      completed: status === "done",
    });

    setErrors({});
    navigate(`/tasks/${task.id}`);
  };

  return (
    <Container className="py-4">
      <h1>Edit Task</h1>
      <Link to={`/tasks/${task.id}`}>Back to Task Details</Link>

      <Form className="mt-3" onSubmit={handleSubmit}>
        {errors.general && <p className="text-danger">{errors.general}</p>}

        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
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

        <Button type="submit">Update Task</Button>
      </Form>
    </Container>
  );
};

export default EditTask;