# ⚡ TaskFlow — MERN Stack Task Tracker

A full-stack Task Tracker web application built with the **MERN stack** (MongoDB, Express.js, React, Node.js).

---

## 🚀 Features

### Mandatory
- ✅ **Full CRUD** — Create, Read, Update, Delete tasks
- ✅ **Form validation** — Client-side + server-side (express-validator)
- ✅ **REST API** — Full RESTful backend with Express.js
- ✅ **MongoDB integration** — Mongoose ODM with proper schema & indexes
- ✅ **Responsive UI** — Works on mobile, tablet, and desktop
- ✅ **Dynamic updates** — No page refresh required (React state management)

### Bonus
- 🔍 **Search** — Search tasks by title or description
- 🔽 **Filter** — Filter by status and priority
- ↕️ **Sort** — Sort by date, title, or due date
- 🏷️ **Tags** — Add comma-separated tags to tasks
- 📅 **Due dates** — Set and track due dates with overdue warnings
- 📊 **Summary stats** — Visual progress ring and count cards
- 🔔 **Toast notifications** — Feedback on every action
- ⚡ **Quick status toggle** — Move tasks through workflow with one click
- 🗑️ **Bulk delete** — Clear all completed tasks at once
- 🌟 **Priority levels** — High / Medium / Low with color coding
- 🔒 **Environment variables** — `.env` for config separation
- ♿ **Accessibility** — Keyboard navigation, reduced motion support

---

## 📁 Project Structure

```
task-tracker/
├── backend/
│   ├── middleware/
│   │   └── errorHandler.js       # Global error handler
│   ├── models/
│   │   └── Task.js               # Mongoose schema
│   ├── routes/
│   │   └── tasks.js              # REST API routes
│   ├── .env.example              # Environment variable template
│   ├── package.json
│   └── server.js                 # Express app + DB connection
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── FilterBar.jsx     # Search, filter, sort UI
    │   │   ├── Notification.jsx  # Toast notifications
    │   │   ├── SummaryBar.jsx    # Stats cards + progress ring
    │   │   ├── TaskCard.jsx      # Individual task display
    │   │   ├── TaskForm.jsx      # Create/Edit form
    │   │   └── TaskList.jsx      # Task grid + states
    │   ├── hooks/
    │   │   └── useTasks.js       # Custom hook — all task logic
    │   ├── utils/
    │   │   └── api.js            # Axios instance + API calls
    │   ├── App.js                # Root component
    │   └── App.css               # All styles
    └── package.json
```

---

## 🛠️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd task-tracker
```

### 2. Backend setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env and add your MONGODB_URI
```

**.env:**
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/tasktracker
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

```bash
npm run dev   # starts with nodemon on port 5000
```

### 3. Frontend setup
```bash
cd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

```bash
npm start     # starts on port 3000
```

Open `http://localhost:3000` 🎉

---

## 🌐 REST API Reference

Base URL: `/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks (supports `?status=`, `?priority=`, `?search=`, `?sort=`) |
| GET | `/tasks/:id` | Get single task |
| POST | `/tasks` | Create new task |
| PUT | `/tasks/:id` | Full update |
| PATCH | `/tasks/:id` | Partial update (e.g., just status) |
| DELETE | `/tasks/:id` | Delete task |
| DELETE | `/tasks` | Delete all completed tasks |

### Task object
```json
{
  "_id": "...",
  "title": "Build the frontend",
  "description": "React components and styling",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2026-06-30T00:00:00.000Z",
  "tags": ["react", "frontend"],
  "createdAt": "...",
  "updatedAt": "..."
}
```

### Valid values
- **status**: `"todo"` | `"in-progress"` | `"completed"`
- **priority**: `"low"` | `"medium"` | `"high"`
- **sort**: `createdAt` | `-createdAt` | `dueDate` | `-dueDate` | `title` | `-title`

---

## ☁️ Deployment

### Backend — Render.com (Free)
1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set Root Directory to `backend`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add environment variables: `MONGODB_URI`, `NODE_ENV=production`, `CLIENT_URL=<your-frontend-url>`
7. Copy the deployed URL (e.g. `https://taskflow-api.onrender.com`)

### Frontend — Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your repo, set Root Directory to `frontend`
3. Add environment variable: `REACT_APP_API_URL=https://taskflow-api.onrender.com/api`
4. Deploy ✅

### MongoDB Atlas (Free)
1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create free M0 cluster
3. Add Database User and IP Whitelist (0.0.0.0/0 for all)
4. Copy connection string to `MONGODB_URI` env var

---

## 🧪 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Axios, Custom Hooks |
| Backend | Node.js, Express.js 4 |
| Database | MongoDB + Mongoose |
| Validation | express-validator (server) + custom (client) |
| Styling | Pure CSS (no UI library) |
| Deployment | Vercel (FE) + Render (BE) + MongoDB Atlas (DB) |

SCREENSHOTS:
<div><img width="853" height="616" alt="{BA8A9015-7399-432C-925D-7DB072E2C992}" src="https://github.com/user-attachments/assets/03e578c4-300b-44d2-9e15-53b7b89a05de" /></div>


<div><img width="796" height="621" alt="{18F1C60F-0423-4F51-8916-7795FED4B883}" src="https://github.com/user-attachments/assets/606542d0-aafd-4760-b95c-cdbfe1a03f41" /></div>


---

## 👨‍💻 Author

Built for COLL-EDGE CONNECT Full Stack Developer Intern Assignment.
