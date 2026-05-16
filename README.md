# CareerPath AI — Automatic Career Suggesting Website

AI-powered career guidance with a **separate frontend and backend**.

## Project structure

```
Automatic Career Suggesting website/
├── backend/                 Express API (MongoDB + Gemini)
│   └── src/
│       ├── index.ts         Server entry
│       ├── routes/          REST endpoints
│       ├── lib/             DB, Gemini, mappers
│       ├── models/          Mongoose schemas
│       └── types/           Shared TypeScript types
├── frontend/                Next.js UI
│   └── src/
│       ├── app/             Pages (home, assessment, results)
│       ├── components/      React components
│       ├── lib/api.ts       HTTP client → backend
│       └── types/           Frontend types
├── package.json             Root scripts (run both apps)
└── README.md
```

There is **one backend** and **one frontend** — no duplicate app folders.

## Prerequisites

- Node.js 18+
- MongoDB (local or [Atlas](https://www.mongodb.com/atlas))
- [Gemini API key](https://aistudio.google.com/apikey)

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

Or per folder:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Backend environment

Copy `backend/.env.example` to `backend/.env`:

```env
PORT=4000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/career-suggester
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash
```

### 3. Frontend environment

Copy `frontend/.env.example` to `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 4. Run both servers

From the project root:

```bash
npm run dev
```

- **Frontend:** http://localhost:3000  
- **Backend API:** http://localhost:4000  

Or separately:

```bash
npm run dev:backend
npm run dev:frontend
```

## API (backend)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/sessions` | Start assessment |
| GET | `/api/sessions/:id` | Get session |
| POST | `/api/chat` | Submit answer |

## Tech stack

| Folder | Stack |
|--------|--------|
| `backend/` | Express, TypeScript, Mongoose, Gemini, MongoDB |
| `frontend/` | Next.js 16, React 19, Tailwind CSS |
