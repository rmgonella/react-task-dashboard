react-task-dashboard

A modern task management dashboard built with React, Tailwind CSS, and Shadcn/UI, designed by Rodrigo Marchi Gonella to consume a PHP API (php-task-manager) with JWT authentication and real-time updates.

Features

JWT Authentication: Secure login using JSON Web Tokens.

Task Management: Real-time task listing, creation, and updates.

React Hooks: Uses useState and useEffect for state and lifecycle management.

Modern Interface: Responsive and elegant design with Tailwind CSS and Shadcn/UI components.

Dedicated Pages: Login, Dashboard, New Task, and Profile.

API Service Layer: Clean abstraction for communicating with the backend API.

Prerequisites

Before you begin, make sure you have the following software installed on your machine:

Node.js
 (version 18 or higher)

pnpm
 (recommended package manager)

A PHP server running the php-task-manager API (available by default at http://localhost:8000/api, but configurable).

Installation

Follow the steps below to set up and run the project locally:

Navigate to the project directory:

cd react-task-dashboard


Install dependencies:

pnpm install

API Configuration

This project consumes an external API. You need to configure the API URL so the application can communicate properly.

Create an .env file:

Copy the example file .env.example to a new file called .env in the project root:

cp .env.example .env


Edit the .env file:

Open the .env file and set the VITE_API_URL variable with the base URL of your PHP API. For example:

VITE_API_URL=http://localhost:8000/api


Important: Make sure the API URL is correct and that your API server is running and accessible.

Running the Project

To start the development server and view the application in your browser:

pnpm run dev


The app will be available at http://localhost:5173 (or another available port) in your browser.

Project Structure
react-task-dashboard/
├── public/
├── src/
│   ├── assets/             # Static assets (images, etc.)
│   ├── components/         # Reusable components (UI, Layout, ProtectedRoute)
│   │   └── ui/             # Shadcn/UI components
│   ├── contexts/           # React contexts (AuthContext)
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utility functions and libraries
│   ├── pages/              # Main app pages (Login, Dashboard, NewTask, Profile)
│   ├── services/           # API service layer
│   ├── App.css             # Global styles
│   ├── App.jsx             # Main app component and route setup
│   ├── index.css           # Tailwind base styles
│   └── main.jsx            # React entry point
├── .env.example            # Example environment file
├── components.json         # Shadcn/UI configuration
├── eslint.config.js        # ESLint configuration
├── index.html              # Main HTML file
├── package.json            # Project dependencies and scripts
├── pnpm-lock.yaml          # pnpm lock file
└── vite.config.js          # Vite configuration

Implemented Pages

Login (/login): User authentication page.

Dashboard (/dashboard): Task overview with listing, filters, and status updates.

New Task (/new-task): Form for creating new tasks.

Profile (/profile): View and edit user information, including password changes.

Authentication

The system uses JWT-based authentication. After a successful login, the token and user data are stored in the browser’s localStorage. All protected routes (/dashboard, /new-task, /profile) verify a valid token before granting access.

Contribution

Feel free to contribute to this project. To do so, follow these steps:

Fork the repository.

Create a new branch (git checkout -b feature/your-feature).

Make your changes and commit them (git commit -m 'Add new feature').

Push to your branch (git push origin feature/your-feature).

Open a Pull Request.

License

This project is licensed under the MIT License. See the LICENSE
 file for details.