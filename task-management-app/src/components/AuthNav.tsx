import Stack from "react-bootstrap/Stack";
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";

const AuthNav = () => {
  const { isAuthenticated, isLoading, user, error } = useAuth0();

  if (isLoading) {
    return <p>Loading authentication...</p>;
  }

  if (error) {
    return <p className="text-danger">Authentication error: {error.message}</p>;
  }

  return (
    <Stack direction="horizontal" gap={3} className="mb-3">
      {isAuthenticated ? (
        <>
          <span>
            Signed in as {user?.name || user?.email || "User"}
          </span>
          <LogoutButton />
        </>
      ) : (
        <LoginButton />
      )}
    </Stack>
  );
};

export default AuthNav;