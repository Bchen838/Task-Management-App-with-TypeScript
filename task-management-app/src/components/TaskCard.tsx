import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import { Link } from "react-router-dom";
import type { TaskCardProps } from "../models/Task.model";

const TaskCard = ({ task, onDelete }: TaskCardProps) => {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{task.title}</Card.Title>
        <Card.Text>
          {task.description || "No description provided"}
        </Card.Text>
        <Card.Text>
          <strong>Status:</strong> {task.status}
        </Card.Text>
        <Card.Text>
          <strong>Completed:</strong> {task.completed ? "Yes" : "No"}
        </Card.Text>

        <Stack direction="horizontal" gap={2}>
          <Link to={`/tasks/${task.id}`}>
            <Button variant="primary">View</Button>
          </Link>

          <Link to={`/tasks/${task.id}/edit`}>
            <Button variant="warning">Edit</Button>
          </Link>

          <Button variant="danger" onClick={() => onDelete(task.id)}>
            Delete
          </Button>
        </Stack>
      </Card.Body>
    </Card>
  );
};

export default TaskCard;