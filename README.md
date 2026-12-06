# Habit Tracker (MERN)

React (Vite) + Bootstrap 5 frontend, Express + MongoDB (Mongoose) backend. No auth: it is a single-user app (see "Notes").

## Run it

Requirements: Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

```bash
# 1. Backend
cd backend
npm install
# edit .env if needed (MONGO_URI, PORT, CLIENT_URL)
npm run dev            # http://localhost:5000

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev            # http://localhost:5173  (proxies /api to :5000)
```

Run `npm test` in `backend/` to check the streak and date logic.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/habits | Create a habit |
| GET | /api/habits | List habits (with streaks and today status) |
| GET | /api/habits/:id | Habit + completion history + stats |
| PUT | /api/habits/:id | Update a habit |
| DELETE | /api/habits/:id | Delete a habit and its completions |
| POST | /api/habits/:id/complete | Mark complete (`{ "date": "YYYY-MM-DD" }`, defaults to today) |
| DELETE | /api/habits/:id/complete?date= | Undo completion |
| GET | /api/stats/dashboard | Dashboard numbers (computed from DB) |
| GET | /api/stats/progress | Daily/weekly stats, last 7 days, per-habit streaks |
| GET | /api/health | Health check |

The brief was cut off at "Also implement appropriate endpoints for…", so the two `/api/stats/*` endpoints are my addition for the Dashboard and Progress pages.

## Design decisions

- **Completions are a separate collection** with a unique index on `(habit, date)`, so duplicates are impossible at the database level, and marking twice is harmless.
- **Dates are `YYYY-MM-DD` strings.** The browser sends its own local "today", so streaks are right in any time zone.
- **Weekly habits** count once per Monday-Sunday week; the streak is consecutive weeks. A streak stays alive until the current day/week ends.
- **Dashboard "overall completion"** = all completions / all expected completions since each habit's start date. "Today" percentage is shown in the ring.

## Notes

- Authentication (bcrypt/JWT) was marked "if implemented", so I left it out and did not add unused dependencies. Habits are shared by whoever uses the server, so do not expose it publicly as is.
