# Task Management Application (TypeScript + React)

This project is a task management application built using React and TypeScript. Allows users to create, view, edit, and delete tasks through a dashboard interface. 
Authentication is implemented using Auth0, providing secure login and user access control. The application uses concepts such as interfaces, typed props, and state management along with 
React features like hooks, context, and routing. 

## Features 
1. View all tasks on a dashboard
2. Create new tasks with validation
3. Edit existing tasks
4. Delete tasks
5. View detailed task information.
6. Authentication using Auth0
7. React Router for multi-page naviation
8. Validation and error handling

### Project Structure 
src/
components/ # Reusable UI components
TaskCard.tsx
LoginButton.tsx
LogoutButton.tsx
AuthNav.tsx

context/ # Global state management (Context API)
TaskContext.ts
TaskProvider.tsx
useTasks.ts

models/ # TypeScript interfaces and data types
Task.model.ts

pages/ # Application pages (routes)
Dashboard.tsx
CreateTask.tsx
TaskDetails.tsx
EditTask.tsx

App.tsx # Main routing component
main.tsx # Application entry point

### Structure Explanation

- **components/**: Reusable UI components used across the app  
- **pages/**: Main views connected to routes  
- **context/**: Global state management using React Context API  
- **models/**: TypeScript interfaces for strong type safety  
- **App.tsx**: Handles routing with React Router  
- **main.tsx**: Entry point where providers (Auth0, Context) are configured  

  #### Installation and Setup
  1. Clone the repository
  2. Install dependencies (npm install)
  3. Install required libraries (react-router, react-bootstrap, and @auth0/auth0-react
  4. Create an Auth0 Application
  5. configure Auth0 settings to include the allowed callback, logout, and web origins URLs.
