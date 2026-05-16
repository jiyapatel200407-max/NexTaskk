# NexTask — Team Task Manager

Full-stack web app for creating projects, assigning tasks, and tracking progress with **Admin / Member** role-based access.

## Features

- **Authentication** — signup, login, JWT sessions
- **Projects & teams** — create projects, invite members by email, Admin/Member roles
- **Tasks** — create, assign, Kanban status (To Do → Done), priorities, due dates
- **Dashboard** — task counts by status, overdue tasks, project overview
- **My Tasks** — all tasks assigned to you across projects

## Tech Stack

| Layer    | Stack                                      |
|----------|--------------------------------------------|
| Frontend | React 19, Vite, Tailwind CSS, React Query  |
| Backend  | Node.js, Express 5, Prisma, PostgreSQL     |
| Auth     | JWT + bcrypt                               |

## Project Structure

```
nextask/
├── backend/          # REST API + Prisma
├── frontend/         # React SPA
├── railway.toml      # Railway deploy config
└── package.json      # Root build/start scripts
```

## Local Development

### 1. PostgreSQL

Create a database and set `backend/.env` (copy from `backend/.env.example`):

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/nextask
JWT_SECRET=your-dev-secret-at-least-32-chars
CLIENT_URL=http://localhost:5173
PORT=5000
```

### 2. Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

API: `http://localhost:5000` · Health: `GET /api/health`

### 3. Frontend

```bash
cd frontend
npm install
# optional: copy .env.example → .env
npm run dev
```

App: `http://localhost:5173`

## Deploy on Railway (recommended — single URL)

This repo is configured to build the React app and serve it from the Express API on **one** Railway service.

### Steps

1. Push the repo to **GitHub**.
2. In [Railway](https://railway.app), **New Project** → **Deploy from GitHub** → select this repo.
3. Set the service **root directory** to the **repository root** (not `backend/`).
4. Add **PostgreSQL** (Railway dashboard → **+ New** → **Database** → PostgreSQL).
5. On the **web service**, add variables (or reference Postgres `DATABASE_URL`):

   | Variable       | Value |
   |----------------|-------|
   | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (reference from Postgres service) |
   | `JWT_SECRET`   | Long random string (e.g. `openssl rand -hex 32`) |
   | `NODE_ENV`     | `production` |
   | `SERVE_CLIENT` | `true` |

6. Deploy. Railway runs `npm run build` then `npm start` (migrations + server).
7. Open the generated **public URL** — signup, create a project, add tasks.

**Health check:** `GET /api/health`

### Optional: separate frontend service

If you host the frontend elsewhere (e.g. Vercel):

- Frontend build: `VITE_API_URL=https://your-api.up.railway.app/api`
- Backend: `CLIENT_URL=https://your-frontend.vercel.app`

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET/POST | `/api/projects` | List / create projects |
| GET/PUT/DELETE | `/api/projects/:id` | Project CRUD (member/admin) |
| POST/DELETE | `/api/projects/:id/members` | Invite / remove members (admin) |
| GET/POST | `/api/projects/:id/tasks` | List / create tasks |
| PUT/DELETE | `/api/projects/:id/tasks/:taskId` | Update / delete task |
| GET | `/api/users/dashboard` | Dashboard stats |

## Submission Checklist

- [ ] Live Railway URL
- [ ] GitHub repository link
- [ ] This README
- [ ] 2–5 min demo video (signup → project → invite → tasks → dashboard)

## License

ISC
