import { Link, useParams, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import { useAuth0 } from "@auth0/auth0-react";
import { useTasks } from "../context/useTasks";

const TaskDetails = () => {
  const { isAuthenticated } = useAuth0();
  const { id } = useParams();
  const { getTaskById, deleteTask } = useTasks();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <Container className="py-4">
        <h1>Unauthorized</h1>
        <p>Please log in first.</p>
        <Link to="/">Back to Dashboard</Link>
      </Container>
    );
  }

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <Container className="py-4">
        <h1>Task Not Found</h1>
        <Link to="/">Back to Dashboard</Link>
      </Container>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/");
  };

  return (
    <Container className="py-4">
      <h1>Task Details</h1>

      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Description:</strong> {task.description || "No description provided"}</p>
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Completed:</strong> {task.completed ? "Yes" : "No"}</p>
      <p><strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}</p>

      <Stack direction="horizontal" gap={2}>
        <Link to="/">
          <Button variant="secondary">Back</Button>
        </Link>

        <Link to={`/tasks/${task.id}/edit`}>
          <Button variant="warning">Edit</Button>
        </Link>

        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
      </Stack>
    </Container>
  );
};

export default TaskDetails;