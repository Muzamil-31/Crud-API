# CRUD API - React + Vite

A simple user management application built with React and Vite. This project allows users to create, read, update, and delete user records using JSON Server without an external database.

## Technologies Used

- React - Component-based user interface.
- Vite - Development and build tool.
- Tailwind CSS - Application styling.
- Axios - HTTP requests and API communication.
- TanStack Query - API data fetching, caching, and query invalidation.
- Formik - Form state management and submission.
- Yup - Form validation.
- JSON Server - Mock REST API using db.json.

## Features

- Add, view, edit, and delete users.
- Form validation and error handling.
- Automatic data refresh after CRUD operations.
- Reusable components and custom hooks.
- Responsive user interface.
- Separation of concerns.

## Installation

Install the project dependencies:

    npm install

## Running the Application

Start the JSON Server:

    npx json-server db.json

Start the React development server in another terminal:

    npm run dev

## API Endpoints

- GET /users - Fetch all users.
- POST /users - Create a new user.
- PUT /users/:id - Update an existing user.
- DELETE /users/:id - Delete a user.

## Data Storage

User records are stored in the db.json file and managed through JSON Server without a separate custom backend or external database.
