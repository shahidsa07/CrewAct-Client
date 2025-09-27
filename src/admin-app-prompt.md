# Prompt for Generating a Server & Admin App for "Project Leap"

## 1. High-Level Goal

You are an expert full-stack developer. Your task is to create a complete backend server and a web-based admin application for "Project Leap," an educational platform where users learn software development by collaborating on real-world projects.

The admin application will be used by platform administrators to manage projects, users, applications, and teams.

## 2. Core Technologies

-   **Backend Framework:** Node.js with Express.js
-   **Database:** Firestore (NoSQL)
-   **Authentication:** Firebase Authentication for admin users.
-   **Frontend Framework:** Next.js with React and TypeScript
-   **UI Components:** ShadCN UI and Tailwind CSS

## 3. Detailed Data Models (Firestore Collections)

Please define the following Firestore collections and data structures:

**a) `projects` collection:**
Each document represents a single project that students can apply for.

```json
{
  "title": "string",
  "description": "string",
  "longDescription": "string", // Detailed markdown description
  "imageUrl": "string",
  "level": "string", // e.g., "Beginner", "Intermediate", "Advanced"
  "status": "string", // e.g., "recruiting", "in-progress", "completed"
  "durationWeeks": "number", // e.g., 8
  "timeCommitment": "string", // e.g., "10-12 hrs/week"
  "techStack": ["string"], // e.g., ["Next.js", "TypeScript", "Firebase"]
  "teamComposition": [
    { "role": "string", "count": "number" } // e.g., { "role": "Frontend Developer", "count": 2 }
  ]
}
```

**b) `users` collection:**
Each document represents a user. The document ID should match the Firebase Auth UID.

```json
{
  "email": "string",
  "displayName": "string",
  "role": "string", // "student", "mentor", or "admin"
  "photoUrl": "string",
  "skills": ["string"],
  "createdAt": "timestamp"
}
```

**c) `applications` collection:**
Each document represents a student's application to a specific project.

```json
{
  "projectId": "string", // Firestore document ID from 'projects'
  "userId": "string", // Firestore document ID from 'users' (student)
  "status": "string", // "pending", "accepted", "rejected"
  "applicationDate": "timestamp",
  "answers": { // Key-value pairs for application questions
    "whyThisProject": "string",
    "relevantExperience": "string"
  }
}
```

**d) `teams` collection:**
Each document represents a team assigned to a project.

```json
{
  "projectId": "string", // Firestore document ID from 'projects'
  "mentorId": "string", // Firestore document ID from 'users' (mentor)
  "members": [
    { "userId": "string", "role": "string" } // List of students on the team
  ],
  "startDate": "timestamp",
  "status": "string" // "forming", "active", "completed"
}
```

## 4. API Endpoints (Express.js)

Create a RESTful API with the following endpoints. All endpoints should be protected and only accessible by authenticated admin users.

**Projects API (`/api/projects`)**
-   `POST /`: Create a new project.
-   `GET /`: Get a list of all projects (with pagination and filtering).
-   `GET /:id`: Get details for a single project.
-   `PUT /:id`: Update a project's details.
-   `DELETE /:id`: Delete a project.

**Users API (`/api/users`)**
-   `GET /`: Get a list of all users (with filtering by role).
-   `GET /:id`: Get details for a single user.
-   `PUT /:id`: Update a user's role or other details.

**Applications API (`/api/applications`)**
-   `GET /`: Get all applications (filterable by project and status).
-   `GET /:id`: Get a single application.
-   `PUT /:id`: Update an application's status (accept/reject).

**Teams API (`/api/teams`)**
-   `POST /`: Create a new team for a project from accepted applications.
-   `GET /`: Get all teams (filterable by project).
-   `PUT /:id`: Update a team (e.g., add/remove members).

## 5. Admin Application UI (Next.js)

Build a clean, intuitive admin dashboard with the following pages/features:

**a) Login Page:**
-   A simple login form for admins to authenticate using Firebase Authentication (Email/Password).

**b) Dashboard Page:**
-   The main landing page after login.
-   Display key stats: Total Projects, Total Users, Pending Applications.
-   Use ShadCN cards and charts for visualization.

**c) Projects Management Page:**
-   Display a table of all projects using `shadcn/ui` Table component.
-   Columns: Title, Level, Status, Duration.
-   Include functionality to **Add New Project** (opens a dialog/modal form).
-   Each row should have **Edit** and **Delete** actions.

**d) Applications Management Page:**
-   Display a table of all applications.
-   Columns: Student Name, Project Title, Status, Application Date.
-   Implement filters to view applications by project and status (e.g., show only "pending" applications for "Project X").
-   Each row should have a **View** action that opens a modal showing the full application details (including answers).
-   The modal should have **Accept** and **Reject** buttons to update the application status.

**e) Users Management Page:**
-   Display a table of all users.
-   Columns: Name, Email, Role.
-   Implement a filter to switch between viewing students, mentors, and admins.
-   Allow admins to change a user's role.
