# FocusBee Enhanced 🐝

A gamified focus and distraction tracker. Focus with a Pomodoro timer, earn bees for your hive, and see your habits in charts.

**Stack:** React (Vite) · Node.js · Express · MongoDB (Mongoose) · JWT · Socket.IO · Chart.js

## Features
- Register and login (bcrypt + JWT access and refresh tokens)
- Adjustable Pomodoro timer with a sound alert and tab-switch distraction detection
- Tasks, sessions and daily goal saved per user in MongoDB
- Hive gamification: 1 bee per 30 focus minutes, a bee is lost when a session is ended early
- XP, levels, day streaks, rank badges and achievements (announced live with Socket.IO)
- Stats: week, month and year charts, task charts, 12-week heatmap
- Hive leaderboard
- Role based access: admins manage users and motivational quotes
- 3D tilt cards and a CSS 3D honeycomb, light and dark mode

## Curriculum concepts used (Web Development III, Units 1 to 4)
| Unit | Where |
|---|---|
| 1: Node, modules, `fs`, `process`, HTTP server | `utils/logger.js`, `server.js`, `/api/status` |
| 2: Express, MVC, routing, middleware, errors | `routes/`, `controllers/`, `middleware/` |
| 3: MongoDB, Mongoose, validation, aggregation, indexes | `models/`, `services/statsService.js`, `controllers/statsController.js` |
| 4: dotenv, bcrypt, JWT, refresh tokens, protected routes, RBAC, EventEmitter, Socket.IO | `.env`, `controllers/authController.js`, `middleware/auth.js`, `utils/events.js`, `socket.js` |

## Run locally
```bash
# 1. backend
cd server
cp .env.example .env      # then fill in MONGO_URI and the two secrets
npm install
npm run seed              # creates the admin account and starter quotes
npm run dev               # http://localhost:5000

# 2. frontend (new terminal)
cd client
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

Default admin (from `.env`): `admin@focusbee.com` / `Admin@12345`. Change it before deploying.

## API overview
| Route | Access |
|---|---|
| `GET /api/status` | public |
| `POST /api/auth/register`, `/login`, `/refresh` | public |
| `POST /api/auth/logout`, `GET /api/auth/me`, `PUT /api/auth/goal` | logged in |
| `/api/tasks`, `/api/sessions` | logged in (own data only) |
| `GET /api/stats/summary`, `/series`, `/heatmap` | logged in |
| `GET /api/hive/leaderboard` | logged in |
| `GET /api/quotes/random` | public |
| `/api/quotes`, `/api/admin/*` | admin only |

## Deploy
- **Database:** MongoDB Atlas (allow access from anywhere)
- **Backend:** Render web service, root directory `server`, build `npm install`, start `npm start`. Add the variables from `server/.env.example`, with `CLIENT_URL` set to your Netlify URL.
- **Frontend:** Netlify, base directory `client`, build `npm run build`, publish `dist`. Set `VITE_API_URL` to your Render URL.

Author: Manpreet Kaur
