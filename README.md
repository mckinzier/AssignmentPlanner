# Assignment Planner

## Project Description
Assignment Planner is a web application designed to help students organize their school assignments, track due dates, and manage their workload. Users can add, edit, delete, sort, and complete assignments.

## Features
- Add, edit, and delete assignments.
- Organize assignments by class.
- Sort and filter assignments.
- Mark assignments as complete or incomplete.
- View assignment information on the dashboard.
- Store assignment data using SQLite.

## Technology Stack
- Frontend: React and Vite
- Backend: Node.js and Express
- Database: SQLite
- Containerization: Docker and Docker Compose
- Version Control: Git and GitHub
- Automated Testing: Node.js tests
- CI/CD: GitHub Actions and Google Cloud Build
- Deployment: Google Cloud Run

## Running the Project Locally

1. Clone the repository.
2. Install the required dependencies.
3. Configure the environment variables.
4. Start the application using Docker Compose.

```bash
docker compose up --build
```

## Testing
The backend includes automated tests for creating, retrieving, updating, and deleting assignments. Tests also check that assignments without a title are rejected.

## Deployment
The application is deployed using Google Cloud Run.

Frontend: https://assignment-planner-frontend-362039929257.us-central1.run.app

Backend: https://assignment-planner-api-362039929257.us-central1.run.app

## Architecture Decisions
React and Vite were used to build the frontend, while Express handles backend requests. SQLite was selected for storing assignment information. Docker makes it easier to run the application consistently, and GitHub Actions helps automate testing.

## AI Usage
ChatGPT and GitHub Copilot were used for assistance with development, debugging, and understanding code. AI-generated or AI-assisted sections should be identified in the relevant code comments.

## Limitations and Future Improvements
The current database uses SQLite, which does not provide persistent storage across all Cloud Run restarts. Future improvements could include a persistent database, assignment reminders, search functionality, and AI-generated task suggestions.
