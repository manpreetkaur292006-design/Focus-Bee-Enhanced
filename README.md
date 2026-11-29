<div align="center">

# 🐝 FocusBee Enhanced

### Focus deeper. Earn bees. Grow your hive.

A gamified full-stack focus and distraction tracker that turns Pomodoro sessions into bees, streaks and beautiful charts.

[🌐 Live Demo](https://focusbee-hive.netlify.app) · [⚙️ API Status](https://focusbee-api.onrender.com/api/status) · [🐛 Report a Bug](https://github.com/manpreetkaur292006-design/Focus-Bee-Enhanced/issues)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-realtime-010101?logo=socketdotio&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-F5B301)

</div>

---

> 💡 **Note:** the backend runs on a free hosting plan, so the very first request after a quiet period can take up to a minute while the server wakes up. After that, everything is fast.

---

## 🎯 A. Problem Statement

### The problem
Staying focused is harder than ever. Students, self-learners and remote workers lose hours to phone checks, tab switching and half-finished tasks, and most of them have **no idea where their time actually goes**. Plain countdown timers only tell you when a session ends. They do not show how often you were distracted, they do not connect the timer to the work you planned to do, and they give you no reason to come back tomorrow, so the habit fades after a few days.

### Target users
| Who | Real-world use case |
|---|---|
| 🎓 Students | Study in focused blocks, track revision time, and build a daily study streak |
| 💻 Developers and remote workers | Protect deep-work time and see how many distractions break their flow |
| 📚 Self-learners | Stay consistent with courses and personal projects |
| 🧑‍🏫 Anyone building a habit | Get clear, honest feedback on their focus patterns |

### Why this application is needed
- **Visibility:** you cannot improve what you cannot see. FocusBee records every focus minute, break and distraction, and turns them into week, month and year charts.
- **Accountability:** ending a session early costs you a bee, so every session feels meaningful.
- **Motivation:** XP, levels, streaks, achievements and a hive that grows over time make consistency rewarding instead of boring.
- **Planning plus tracking in one place:** a task checklist sits next to the timer, so users plan, focus and review without switching apps.

---

## 💡 B. Solution and Technology Stack

### Proposed solution
FocusBee is a full-stack web application. Users create an account, plan their tasks, and run Pomodoro focus sessions with custom lengths. The app detects distractions, saves every session to the user's own account, and the server turns that data into XP, levels, streaks, bees, achievements and charts. A leaderboard and live notifications keep the experience social and engaging.

### ✨ Features implemented

**⏱️ Focus Zone**
- Pomodoro timer with **custom focus and break lengths** and quick presets (25/5, 50/10, 15/3)
- 🔔 Sound alert when a focus or break phase ends
- 😅 Distraction tracking: automatic tab-switch detection and a manual button, with a live focus score
- ✅ Task checklist that can be ticked off while the timer runs
- 💬 Motivational quotes served from the database

**🍯 Gamification**
- 🐝 **Hive system:** earn one bee for every 30 minutes of focus, and lose one when a session is ended early
- ⭐ XP, levels and rank badges (Larva → Worker Bee → Honey Maker → Queen Bee)
- 🔥 Daily streaks and a configurable daily goal
- 🏅 Achievements that unlock and are announced **live** over WebSockets
- 🏆 Hive leaderboard to compare with other users

**📊 Analytics**
- Focus time, break time and distraction trends by **week, month and year**
- Task charts: set, completed and remaining
- 12-week focus heatmap
- Every number is calculated on the server with MongoDB aggregation pipelines

**🔐 Accounts and security**
- Registration and login with **bcrypt**-hashed passwords
- **JWT access and refresh tokens**, with automatic refresh and token rotation
- Protected routes, and every user can only access their own data
- **Role-based access control** for admin features
- Input validation, centralised error handling and request logging

**🎨 Design**
- Bee-and-honey theme with a polished **light and dark mode**
- 3D honeycomb hero, tilt cards and animated bees
- Show and hide password on the login and register forms
- Fully responsive layout

### 🛠️ Technology stack

| Layer | Technologies |
|---|---|
| 🎨 Frontend | React 19, Vite, React Router, Chart.js, Socket.IO client, CSS |
| ⚙️ Backend | Node.js, Express, Socket.IO, EventEmitter |
| 🗄️ Database | MongoDB Atlas, Mongoose |
| 🔑 Authentication | JWT (access and refresh tokens), bcrypt, role-based middleware |
| ☁️ Deployment | Netlify (client), Render (server), MongoDB Atlas (database) |

### 🔧 How the technologies solve the problem

| Need | How it is solved |
|---|---|
| Accurate timing | A custom `useTimer` React hook based on real timestamps, so the clock stays correct even when the browser throttles a background tab |
| Detecting distractions | The browser Page Visibility API counts tab switches, plus a manual "I got distracted" button |
| Saving progress per user | Express REST API and Mongoose models (`User`, `Task`, `Session`, `Quote`) in MongoDB Atlas |
| Secure accounts | bcrypt password hashing, short-lived JWT access tokens, and rotating refresh tokens |
| Separating users and admins | `protect` and `authorize` middleware enforce roles on every protected route |
| Meaningful statistics | MongoDB aggregation pipelines compute totals, XP, streaks, bees and time-series data on the server |
| Instant feedback | A Node `EventEmitter` announces saved sessions, an achievements engine reacts, and Socket.IO pushes the result to the user's browser |
| Clear visual reports | Chart.js bar, line and doughnut charts, plus a custom heatmap |
| Reliable errors | One central error handler returns the same JSON format for validation, authentication and server errors |

### 🧱 Project structure

```
Focus-Bee-Enhanced/
├── client/                  # React app (Vite)
│   └── src/
│       ├── api/             # fetch wrapper with automatic token refresh
│       ├── components/      # NavBar, TimerRing, HiveGrid, Heatmap, ...
│       ├── context/         # Auth, Theme and Toast providers
│       ├── hooks/           # useTimer
│       ├── pages/           # Home, Focus, Dashboard, Stats, Hive, Admin
│       └── utils/           # formatting and sound helpers
└── server/                  # REST API and real-time server
    ├── config/              # database connection
    ├── controllers/         # request handlers
    ├── middleware/          # auth, RBAC, logging, error handling
    ├── models/              # User, Task, Session, Quote
    ├── routes/              # REST endpoints
    ├── services/            # stats and aggregation logic
    ├── utils/               # logger, events, tokens, achievements
    └── socket.js            # real-time events
```

**How it flows:** React ➜ REST API (Express) ➜ MongoDB. When a session is saved, the controller emits an event, the achievements engine reacts, and Socket.IO pushes the update to the user's browser instantly.

### 🗃️ Database design

| Collection | Key fields |
|---|---|
| **User** | `name`, `email` (unique), `password` (hashed), `role` (`user` or `admin`), `dailyGoalMinutes`, `achievements`, `refreshToken` |
| **Task** | `user` (reference), `text`, `completed`, `completedAt` |
| **Session** | `user` (reference), `day` (`YYYY-MM-DD`), `focusSeconds`, `breakSeconds`, `distractions`, `completed`, `score` |
| **Quote** | `text`, `author` |

---

## 🚀 C. How to Run the Application

### 1️⃣ Prerequisites
- [Node.js](https://nodejs.org) version 18 or newer (check with `node -v`)
- [Git](https://git-scm.com)
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account
- Any code editor, for example VS Code

### 2️⃣ Clone the repository
```bash
git clone https://github.com/manpreetkaur292006-design/Focus-Bee-Enhanced.git
cd Focus-Bee-Enhanced
```

### 3️⃣ Set up the database (MongoDB Atlas)
1. Sign in to MongoDB Atlas and create a **free (M0) cluster**.
2. Open **Database Access**, click **Add New Database User**, choose a username and a password (letters and numbers only), and give it **Read and write to any database**.
3. Open **Network Access**, click **Add IP Address**, and choose **Allow access from anywhere** (`0.0.0.0/0`).
4. Open your cluster, click **Connect → Drivers**, and copy the connection string. It looks like this:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/
   ```
5. Replace `<username>` and `<password>` with the ones you created, and add the database name `focusbee` after `.mongodb.net/`. You will paste this into the backend `.env` file in the next step.

The collections (`users`, `tasks`, `sessions`, `quotes`) are created automatically the first time the app runs.

### 4️⃣ Configure and start the backend
```bash
cd server
cp .env.example .env        # on Windows use: copy .env.example .env
```
Open `server/.env` and fill in the values:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port for the API | `5000` |
| `MONGO_URI` | Your Atlas connection string from step 3 | `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/focusbee?retryWrites=true&w=majority` |
| `JWT_ACCESS_SECRET` | Long random string for access tokens | generate one (see below) |
| `JWT_REFRESH_SECRET` | A different long random string for refresh tokens | generate one (see below) |
| `CLIENT_URL` | Frontend address allowed to call the API | `http://localhost:5173` |
| `ADMIN_EMAIL` | Email for the admin account created by the seed script | `admin@focusbee.com` |
| `ADMIN_PASSWORD` | Password for that admin account | choose a strong password |

Generate each secret with this command (run it twice, once per secret):
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Then install, seed and start:
```bash
npm install
npm run seed        # creates the admin account and 8 starter quotes
npm run dev         # starts the API with auto-reload
```
You should see `MongoDB connected` and `Server running on http://localhost:5000`.

### 5️⃣ Configure and start the frontend
Open a **second terminal**:
```bash
cd client
cp .env.example .env        # on Windows use: copy .env.example .env
```
The default `client/.env` already contains the right value for local development:
```
VITE_API_URL=http://localhost:5000
```
Then:
```bash
npm install
npm run dev
```

### 6️⃣ Access the application

| What | URL |
|---|---|
| 🎨 Frontend (the app) | http://localhost:5173 |
| ⚙️ Backend API | http://localhost:5000 |
| ✅ API status check | http://localhost:5000/api/status |

To try the **admin** role, log in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in `server/.env`. To try the **user** role, click *Log in → Create an account* and register a new account.

### 🧪 Production build (optional)
```bash
cd client
npm run build       # creates client/dist
```

---

## 👥 D. Actors / User Roles

FocusBee has three actors. Roles are stored on the user account and enforced by middleware on every protected route.

| Actor | How they get the role | Responsibilities | Permissions |
|---|---|---|---|
| 🌍 **Guest** | Anyone who is not logged in | Explore the landing page, create an account or log in | View the home page, register, log in, refresh a token, read a random quote. **Cannot** access the app pages or any personal data |
| 👤 **User** | Registers through the app (default role) | Plan tasks, run focus sessions, track distractions, review statistics and compete on the hive leaderboard | Full access to **their own** tasks, sessions, goal, statistics and achievements, and read access to the leaderboard. **Cannot** see other users' private data or any admin feature |
| 👑 **Admin** | Created by the seed script, or promoted by another admin | Keep the platform healthy: manage users and curate the motivational quotes | Everything a user can do, plus: view platform overview numbers, list users, change user roles, delete users together with their data, and add or remove quotes. Admins **cannot** change their own role or delete their own account |

**How access is enforced**
- `protect` middleware: requires a valid JWT access token and loads the user.
- `authorize("admin")` middleware: returns `403 Forbidden` if a normal user calls an admin endpoint.
- Every task and session query is filtered by the logged-in user's id, so users can never read or change another user's data.

---

## 📡 E. Actor-Wise API Documentation

**Base URL (local):** `http://localhost:5000`  
**Base URL (live):** `https://focusbee-api.onrender.com`

### 🔑 Authentication
Protected endpoints need the access token in the request header:
```
Authorization: Bearer <accessToken>
```
Access tokens last 15 minutes. When one expires, call `POST /api/auth/refresh` with the refresh token (valid for 7 days) to get a new pair. The frontend does this automatically.

### 📦 Response format
Every successful response looks like this:
```json
{ "success": true, "data": { } }
```
Every error uses the same shape:
```json
{ "success": false, "message": "Description of what went wrong" }
```

| Status | Meaning |
|---|---|
| `200` / `201` | Success / created |
| `400` | Validation error or bad input |
| `401` | Missing, invalid or expired token, or wrong credentials |
| `403` | Logged in but not allowed (for example a user calling an admin route) |
| `404` | Resource or route not found |
| `409` | Conflict, for example the email is already registered |
| `500` | Unexpected server error |

---

### 🌍 Actor: Guest (public, no login required)

| Method | Endpoint | Description | Auth | Body / parameters |
|---|---|---|---|---|
| GET | `/api/status` | Check that the server is running | None | None |
| POST | `/api/auth/register` | Create a new account (role `user`) | None | `name`, `email`, `password` (min 6 characters) |
| POST | `/api/auth/login` | Log in and receive tokens | None | `email`, `password` |
| POST | `/api/auth/refresh` | Exchange a refresh token for a new token pair | None | `refreshToken` |
| GET | `/api/quotes/random` | Get one random motivational quote | None | None |

**Example request:** `POST /api/auth/register`
```json
{
  "name": "Asha Verma",
  "email": "asha@example.com",
  "password": "secret123"
}
```
**Example response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "6740b1c2f1a2b3c4d5e6f701",
      "name": "Asha Verma",
      "email": "asha@example.com",
      "role": "user",
      "dailyGoalMinutes": 60
    },
    "accessToken": "<jwt access token>",
    "refreshToken": "<jwt refresh token>"
  }
}
```

**Example request:** `POST /api/auth/login`
```json
{
  "email": "asha@example.com",
  "password": "secret123"
}
```
**Example response:** `200 OK` (same shape as registration)
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "6740b1c2f1a2b3c4d5e6f701",
      "name": "Asha Verma",
      "email": "asha@example.com",
      "role": "user",
      "dailyGoalMinutes": 60
    },
    "accessToken": "<jwt access token>",
    "refreshToken": "<jwt refresh token>"
  }
}
```

**Example error:** wrong password, `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**Example request:** `GET /api/quotes/random`  
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "6740b1c2f1a2b3c4d5e6f7a1",
    "text": "The secret of getting ahead is getting started.",
    "author": "Mark Twain"
  }
}
```

---

### 👤 Actor: User (login required, own data only)

All endpoints below need the `Authorization: Bearer <accessToken>` header.

#### Account

| Method | Endpoint | Description | Body / parameters |
|---|---|---|---|
| GET | `/api/auth/me` | View the logged-in profile | None |
| PUT | `/api/auth/goal` | Update the daily focus goal | `dailyGoalMinutes` (5 to 720) |
| POST | `/api/auth/logout` | Log out and invalidate the refresh token | None |

#### Tasks

| Method | Endpoint | Description | Body / parameters |
|---|---|---|---|
| GET | `/api/tasks` | List my tasks | None |
| POST | `/api/tasks` | Create a task | `text` (required, max 120 characters) |
| PUT | `/api/tasks/:id` | Edit a task or mark it done or not done | `text` and/or `completed` |
| DELETE | `/api/tasks/:id` | Delete a task | None |

#### Focus sessions

| Method | Endpoint | Description | Body / parameters |
|---|---|---|---|
| POST | `/api/sessions` | Save a focus or break session | `day` (`YYYY-MM-DD`), `focusSeconds`, `breakSeconds`, `distractions`, `completed` |
| GET | `/api/sessions` | List my recent focus sessions | Query: `limit` (default 20, max 100) |
| DELETE | `/api/sessions` | Clear my whole history (resets XP and bees) | None |

#### Statistics and hive

| Method | Endpoint | Description | Body / parameters |
|---|---|---|---|
| GET | `/api/stats/summary` | XP, level, streak, bees, badge, today's totals, goal progress, tasks and achievements | Query: `day` (`YYYY-MM-DD`) |
| GET | `/api/stats/series` | Focus, break and distraction totals for charts | Query: `range` (`week`, `month` or `year`), `day` |
| GET | `/api/stats/heatmap` | Focus minutes for each of the last 84 days | Query: `day` |
| GET | `/api/hive/leaderboard` | Top 10 hives ranked by bees | None |

**Example request:** `POST /api/tasks`
```json
{
  "text": "Finish project report"
}
```
**Example response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "6740b2d8f1a2b3c4d5e6f802",
    "user": "6740b1c2f1a2b3c4d5e6f701",
    "text": "Finish project report",
    "completed": false,
    "completedAt": null,
    "createdAt": "2026-11-29T09:15:00.000Z",
    "updatedAt": "2026-11-29T09:15:00.000Z"
  }
}
```

**Example request:** `PUT /api/tasks/6740b2d8f1a2b3c4d5e6f802`
```json
{
  "completed": true
}
```
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "6740b2d8f1a2b3c4d5e6f802",
    "user": "6740b1c2f1a2b3c4d5e6f701",
    "text": "Finish project report",
    "completed": true,
    "completedAt": "2026-11-29T10:02:00.000Z",
    "createdAt": "2026-11-29T09:15:00.000Z",
    "updatedAt": "2026-11-29T10:02:00.000Z"
  }
}
```

**Example request:** `POST /api/sessions`
```json
{
  "day": "2026-11-29",
  "focusSeconds": 1500,
  "breakSeconds": 0,
  "distractions": 2,
  "completed": true
}
```
**Example response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "6740b3a1f1a2b3c4d5e6f903",
    "user": "6740b1c2f1a2b3c4d5e6f701",
    "day": "2026-11-29",
    "focusSeconds": 1500,
    "breakSeconds": 0,
    "distractions": 2,
    "completed": true,
    "score": 80,
    "createdAt": "2026-11-29T10:30:00.000Z",
    "updatedAt": "2026-11-29T10:30:00.000Z"
  }
}
```

**Example request:** `PUT /api/auth/goal`
```json
{
  "dailyGoalMinutes": 90
}
```
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "6740b1c2f1a2b3c4d5e6f701",
      "name": "Asha Verma",
      "email": "asha@example.com",
      "role": "user",
      "dailyGoalMinutes": 90
    }
  }
}
```

**Example request:** `GET /api/stats/summary?day=2026-11-29`  
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "focusSeconds": 5400,
    "breakSeconds": 900,
    "distractions": 4,
    "sessions": 3,
    "brokenSessions": 0,
    "xp": 160,
    "level": 2,
    "levelProgress": 60,
    "bees": 3,
    "beeProgress": 0,
    "badge": "🐝 Worker Bee",
    "streak": 2,
    "tasks": { "total": 5, "completed": 3, "remaining": 2 },
    "today": { "focusSeconds": 3000, "breakSeconds": 600, "distractions": 2 },
    "goal": { "minutes": 90, "progress": 55.5, "completed": false },
    "achievements": [
      {
        "key": "first_focus",
        "icon": "🎯",
        "label": "First Focus",
        "description": "Focus for 10 minutes in total",
        "unlocked": true
      },
      {
        "key": "task_master",
        "icon": "✅",
        "label": "Task Master",
        "description": "Complete 10 tasks",
        "unlocked": false
      }
    ]
  }
}
```

**Example request:** `GET /api/stats/series?range=week&day=2026-11-29`  
**Example response:** `200 OK` (the `week` range returns 7 rows, `month` returns 30, `year` returns 12 months)
```json
{
  "success": true,
  "data": {
    "range": "week",
    "rows": [
      { "label": "2026-11-27", "focusMinutes": 50, "breakMinutes": 10, "distractions": 1 },
      { "label": "2026-11-28", "focusMinutes": 0, "breakMinutes": 0, "distractions": 0 },
      { "label": "2026-11-29", "focusMinutes": 50, "breakMinutes": 10, "distractions": 2 }
    ]
  }
}
```

**Example request:** `GET /api/hive/leaderboard`  
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": [
    { "id": "6740b1c2f1a2b3c4d5e6f701", "name": "Asha Verma", "focusMinutes": 135, "bees": 4, "isMe": true, "rank": 1 },
    { "id": "6740b1c2f1a2b3c4d5e6f755", "name": "Ravi Kumar", "focusMinutes": 80, "bees": 2, "isMe": false, "rank": 2 }
  ]
}
```

**Example error:** calling a protected route without a token, `401 Unauthorized`
```json
{
  "success": false,
  "message": "Please log in to continue"
}
```

---

### 👑 Actor: Admin (admin role required)

Admins can call every **User** endpoint above, plus the endpoints below. Each one needs the `Authorization: Bearer <accessToken>` header of an admin account. A normal user receives `403 Forbidden`.

| Method | Endpoint | Description | Body / parameters |
|---|---|---|---|
| GET | `/api/admin/overview` | Platform totals: users, sessions, tasks and focus minutes | None |
| GET | `/api/admin/users` | List all users | None |
| PUT | `/api/admin/users/:id/role` | Promote or demote a user | `role` (`user` or `admin`) |
| DELETE | `/api/admin/users/:id` | Delete a user together with their tasks and sessions | None |
| GET | `/api/quotes` | List all motivational quotes | None |
| POST | `/api/quotes` | Add a quote | `text` (required, max 240), `author` (optional) |
| DELETE | `/api/quotes/:id` | Remove a quote | None |

**Example request:** `GET /api/admin/overview`  
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "users": 12,
    "tasks": 48,
    "sessions": 136,
    "focusMinutes": 3920
  }
}
```

**Example request:** `PUT /api/admin/users/6740b1c2f1a2b3c4d5e6f701/role`
```json
{
  "role": "admin"
}
```
**Example response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "6740b1c2f1a2b3c4d5e6f701",
    "name": "Asha Verma",
    "email": "asha@example.com",
    "role": "admin",
    "createdAt": "2026-11-28T08:00:00.000Z"
  }
}
```

**Example request:** `POST /api/quotes`
```json
{
  "text": "A bee does not stop for distractions.",
  "author": "FocusBee"
}
```
**Example response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "6740b4c9f1a2b3c4d5e6fa04",
    "text": "A bee does not stop for distractions.",
    "author": "FocusBee",
    "createdAt": "2026-11-29T11:00:00.000Z",
    "updatedAt": "2026-11-29T11:00:00.000Z"
  }
}
```

**Example request:** `DELETE /api/admin/users/6740b1c2f1a2b3c4d5e6f755`  
**Example response:** `200 OK`
```json
{
  "success": true,
  "message": "User and their data deleted"
}
```

**Example error:** a normal user calling an admin route, `403 Forbidden`
```json
{
  "success": false,
  "message": "You do not have permission to do this"
}
```

---

### ⚡ Real-time events (Socket.IO)

The server also pushes live events to the logged-in user's browser. The client connects with the access token, and each user joins a private room, so events only reach their own screens.

| Event | Sent when | Payload |
|---|---|---|
| `stats:updated` | A session or task is saved, or history is cleared | None (the page reloads its data) |
| `achievement:unlocked` | The user earns a new achievement | `{ "key": "first_focus", "icon": "🎯", "label": "First Focus" }` |

---

## ☁️ Deployment

| Part | Platform | Live address |
|---|---|---|
| 🎨 Frontend | Netlify | https://focusbee-hive.netlify.app |
| ⚙️ Backend | Render | https://focusbee-api.onrender.com |
| 🗄️ Database | MongoDB Atlas | Managed cloud cluster |

| Setting | Backend (Render) | Frontend (Netlify) |
|---|---|---|
| Root / base directory | `server` | `client` |
| Build command | `npm install` | `npm run build` |
| Start / publish | `npm start` | `client/dist` |
| Environment variables | The variables from the table in section C | `VITE_API_URL` set to the Render address |

Every push to `main` redeploys both services automatically.

---

## 🗺️ Roadmap
- [ ] Interactive 3D analytics view
- [ ] Friends and team hives
- [ ] Installable PWA with focus notifications
- [ ] Weekly email progress reports

---

## 👩‍💻 Author

**Manpreet Kaur**

[![GitHub](https://img.shields.io/badge/GitHub-manpreetkaur292006--design-181717?logo=github)](https://github.com/manpreetkaur292006-design)

<div align="center">

If you like FocusBee, give it a ⭐ and stay focused 🐝

</div>