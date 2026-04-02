import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { Auth0Provider } from "@auth0/auth0-react";
import App from "./App";
import { TaskProvider } from "./context/TaskProvider";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Auth0Provider
      domain={"dev-wd2smt1id1z5gfzv.us.auth0.com"}
      clientId={"xdCLX5jocIkhhlphcc4aAYTKCVdNDt4s"}
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
    >
      <TaskProvider>
        <App />
      </TaskProvider>
    </Auth0Provider>
  </React.StrictMode>
);