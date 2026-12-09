# Todoist API

A REST API for a Todoist-style task manager: users, projects, tasks and comments.
Node.js, Express, PostgreSQL with Sequelize, and JWT authentication.

## Endpoints

| Path | Access | What it covers |
|---|---|---|
| `/api/auth` | public | `/register` and `/login` |
| `/api/users` | admin | list, create, update and delete users |
| `/api/projects` | signed-in user | list, create, update and delete projects |
| `/api/tasks` | signed-in user | list, create, update and delete tasks |
| `/api/comments` | signed-in user | comments on projects and tasks |

Requests are validated before they reach the controllers, and logs are written with Winston.

## Run with Docker

Create a `.env` file with:

```
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
DB_HOST=postgres
JWT_SECRET=
```

```bash
docker compose up --build
```

This runs the database migrations and starts the API on http://localhost:5000.

## Run without Docker

Needs Node.js and a running PostgreSQL. Set the `DB_*` and `JWT_SECRET` variables in `.env`, then:

```bash
npm install
npx sequelize-cli db:migrate
npm start
```
