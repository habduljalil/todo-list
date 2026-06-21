# Ordered List

A containerized, modular ToDo application with secure authentication and ordered lists.
Built with React + Vite (frontend), Node.js + Express (backend), and PostgreSQL (database).
Designed as a multi-tier system for technical evaluation: supports user registration, authentication, and full CRUD for lists and items.

## Project Overview

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + JWT authentication
- Database: PostgreSQL
- Orchestration: Docker Compose

## What this app does

- Register and log in users
- Create and manage multiple lists
- Add items to a specific list
- View items grouped by list
- Reorder list items and keep positions sequential
- Delete items and automatically shift remaining item positions
- Protect list and todo actions with authentication

## Repository Structure

```
Ordered-List/
├── backend/                  # Express backend source
│   ├── src/
│   │   ├── app/              # feature modules: auth, list, todo
│   │   ├── database.js       # PostgreSQL pool and init
│   │   ├── middleware/       # auth middleware and error utilities
│   │   └── server.js         # API server entrypoint
│   └── package.json
├── frontend/                 # React frontend source
│   ├── src/
│   │   ├── api/              # API client wrappers
│   │   ├── components/       # UI components
│   │   ├── context/          # auth context
│   │   └── pages/            # page views
│   ├── package.json
│   └── Dockerfile
├── database/                 # database init SQL
│   └── init.sql
├── docker-compose.yml
├── .env                      # local environment variables (ignored)
├── .gitignore
└── README.md
```

## Environment

Create a `.env` file in the repository root with the following values:

```ini
DB_NAME=todoapp
DB_USER=postgres
DB_PASSWORD=your_database_password
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

## Run with Docker

Start the application stack:

```bash
docker compose up --build
```

Service URLs:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- PostgreSQL: localhost:5432

To stop the stack:

```bash
docker compose down
```

To remove the database volume as well:

```bash
docker compose down -v
```

## Local Development

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend listens on port `3000` by default.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and communicates with the backend through `/api/*`.

## Database Schema

The PostgreSQL init script (`database/init.sql`) creates:

- `users`
- `lists`
- `todos`

Table highlights:

- `users` stores registered user accounts
- `lists` stores user-owned lists
- `todos` stores list items with `list_id`, `user_id`, and ordering behavior

## API Reference

### Authentication

| Method | Endpoint             | Description                    |
| ------ | -------------------- | ------------------------------ |
| POST   | `/api/auth/register` | Register a new user            |
| POST   | `/api/auth/login`    | Log in and receive a JWT       |
| GET    | `/api/auth/me`       | Get current authenticated user |

### Lists

| Method | Endpoint         | Description            |
| ------ | ---------------- | ---------------------- |
| POST   | `/api/lists`     | Create a new list      |
| GET    | `/api/lists`     | Get all lists for user |
| DELETE | `/api/lists/:id` | Delete a list          |

### Todos

| Method | Endpoint         | Description                              |
| ------ | ---------------- | ---------------------------------------- |
| GET    | `/api/todos`     | Get todos, optionally filtered by listId |
| POST   | `/api/todos`     | Create a todo item                       |
| GET    | `/api/todos/:id` | Get a single todo by ID                  |
| PATCH  | `/api/todos/:id` | Update a todo item                       |
| DELETE | `/api/todos/:id` | Delete a todo item                       |

> Note: `/api/todos` and `/api/lists` require authentication via cookies or bearer token.

## Tech Stack

- Node.js
- Express
- PostgreSQL
- React
- Vite
- Tailwind CSS
- Docker
- Docker Compose

## Notes

- The `database/` directory only contains the initialization SQL script.
- Large local database directories and backups are ignored via `.gitignore`.
- Secrets and local config should remain in `.env` and should not be committed.
