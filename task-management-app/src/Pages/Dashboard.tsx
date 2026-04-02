import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { useTasks } from "../context/useTasks";
import TaskCard from "../components/TaskCard";
import AuthNav from "../components/AuthNav";

const Dashboard = () => {
  const { tasks, deleteTask } = useTasks();
  const { isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) {
    return (
      <Container className="py-4">
        <p>Loading...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <p className="text-danger">Authentication error: {error.message}</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <AuthNav />

      <Stack direction="horizontal" className="mb-4 justify-content-between">
        <h1>Task Dashboard</h1>

        {isAuthenticated && (
          <Link to="/create">
            <Button>Create New Task</Button>
          </Link>
        )}
      </Stack>

      {!isAuthenticated ? (
        <p>Please log in to view and manage tasks.</p>
      ) : tasks.length === 0 ? (
        <p>Add your first task to get started.</p>
      ) : (
        tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={deleteTask} />
        ))
      )}
    </Container>
  );
};

export default Dashboard;