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

## 📖 About

FocusBee helps you stay focused and understand your habits. Run Pomodoro sessions, track every distraction, tick off tasks, and watch your productivity grow into a hive of bees. Your progress is saved to your own account, analysed on the server and shown in clear charts you will actually want to look at.

---

## ✨ Features

### ⏱️ Focus Zone
- Pomodoro timer with **custom focus and break lengths** and quick presets
- 🔔 Sound alert when a focus or break phase ends
- 😅 Distraction tracking: tab switches and a manual button, with a live focus score
- ✅ Task checklist you can tick off while the timer runs
- 💬 Motivational quotes served from the database

### 🍯 Gamification
- 🐝 **Hive system**: earn a bee for every 30 minutes of focus, lose one when you end a session early
- ⭐ XP, levels and rank badges (Larva → Worker Bee → Honey Maker → Queen Bee)
- 🔥 Daily streaks and a configurable daily goal
- 🏅 Achievements unlocked and announced **live** over WebSockets
- 🏆 Hive leaderboard to compare with other beekeepers

### 📊 Analytics
- Focus vs break time and distraction trends by **week, month and year**
- Task charts: set, completed and remaining
- 12-week focus heatmap
- All numbers calculated on the server with MongoDB aggregation pipelines

### 🔐 Accounts and Security
- Register and login with **bcrypt**-hashed passwords
- **JWT access and refresh tokens** with automatic refresh and rotation
- Protected routes, with every user able to see only their own data
- **Role-based access control**: admins manage users and the quote library
- Centralised error handling and request logging

### 🎨 Design
- Bee-and-honey theme with a polished **light and dark mode**
- 3D honeycomb hero, tilt cards and animated bees
- Show and hide password on login and register
- Fully responsive layout

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| 🎨 Frontend | React 19, Vite, React Router, Chart.js, Socket.IO client, CSS |
| ⚙️ Backend | Node.js, Express, Socket.IO, EventEmitter |
| 🗄️ Database | MongoDB Atlas, Mongoose (schemas, validation, indexes, aggregation) |
| 🔑 Auth | JWT (access and refresh), bcrypt, role-based middleware |
| ☁️ Deployment | Netlify (client), Render (server), MongoDB Atlas |

---

## 🧱 Architecture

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

---

## 🔌 API Overview

| Method and route | Access | Purpose |
|---|---|---|
| `GET /api/status` | 🌍 Public | Server status check |
| `POST /api/auth/register` · `login` · `refresh` | 🌍 Public | Authentication |
| `POST /api/auth/logout` · `GET /api/auth/me` · `PUT /api/auth/goal` | 🔒 User | Account and daily goal |
| `/api/tasks` | 🔒 User | Task CRUD (own data only) |
| `/api/sessions` | 🔒 User | Save and list focus sessions |
| `GET /api/stats/summary` · `series` · `heatmap` | 🔒 User | Aggregated analytics |
| `GET /api/hive/leaderboard` | 🔒 User | Top hives |
| `GET /api/quotes/random` | 🌍 Public | Random motivational quote |
| `/api/quotes` · `/api/admin/*` | 👑 Admin | Manage quotes and users |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or newer
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1️⃣ Clone the repository
```bash
git clone https://github.com/manpreetkaur292006-design/Focus-Bee-Enhanced.git
cd Focus-Bee-Enhanced
```

### 2️⃣ Start the backend
```bash
cd server
cp .env.example .env     # on Windows: copy .env.example .env
npm install
npm run seed             # creates the admin account and starter quotes
npm run dev              # http://localhost:5000
```

### 3️⃣ Start the frontend
Open a second terminal:
```bash
cd client
cp .env.example .env     # on Windows: copy .env.example .env
npm install
npm run dev              # http://localhost:5173
```

### 🔧 Environment variables

**`server/.env`**

| Variable | Description |
|---|---|
| `PORT` | API port (default `5000`) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_ACCESS_SECRET` | Secret for short-lived access tokens |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens |
| `CLIENT_URL` | Allowed frontend origin(s), comma separated |
| `ADMIN_EMAIL` · `ADMIN_PASSWORD` | Credentials for the seeded admin account |

**`client/.env`**

| Variable | Description |
|---|---|
| `VITE_API_URL` | URL of the backend API |

> 💡 Generate strong secrets with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

---

## ☁️ Deployment

| Part | Platform | Settings |
|---|---|---|
| 🗄️ Database | MongoDB Atlas | Allow network access from anywhere |
| ⚙️ Backend | Render | Root `server`, build `npm install`, start `npm start`, add the server variables |
| 🎨 Frontend | Netlify | Base `client`, build `npm run build`, publish `client/dist`, set `VITE_API_URL` |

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