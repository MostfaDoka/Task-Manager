# Task Management API

A RESTful API built with Node.js, Express.js, and MongoDB that allows users to manage their personal tasks securely.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Express Validator
- Helmet

## Features

- User Registration and Login.
- Password Hashing.
- JWT Authentication.
- Create, Read, Update, and Delete Tasks.
- User-specific Task Access.
- Input Validation.
- Centralized Error Handling.
- Security Headers using Helmet.

## API Endpoints

### Authentication

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | /api/users/register | Register a new user |
| POST   | /api/users/login    | Login               |

### Tasks

| Method | Endpoint        | Description         |
| ------ | --------------- | ------------------- |
| GET    | /api/tasks      | Get all user tasks  |
| GET    | /api/tasks/\:id | Get a specific task |
| POST   | /api/tasks      | Create a task       |
| PATCH  | /api/tasks/\:id | Update a task       |
| DELETE | /api/tasks/\:id | Delete a task       |

All task endpoints require authentication.

## Installation

1. Clone the repository.

2. Install dependencies:

   npm install

3. Create a `.env` file based on `.env.example`.

4. Add your environment variables:

   - MONGO_URL
   - JWT_SECRET
   - JWT_EXPIRES_IN
   - PORT


## Security

- Passwords are hashed using bcrypt.
- JWT protects private routes.
- Users can only access their own tasks.
- Input validation is applied to incoming requests.
- Helmet adds security-related HTTP headers.
