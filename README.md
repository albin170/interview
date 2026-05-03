# AI Interview Simulator

A full-stack mock interview platform with real-time AI feedback.

## Tech Stack
- **Frontend**: React 18 + Vite, CSS Modules, Chart.js
- **Backend**: FastAPI (Python), OpenAI GPT-4o-mini (with heuristic fallback)
- **Voice**: Web Speech API (Chrome/Edge)

## Quick Start

### Prerequisites
- **Python 3.10+** — for the backend
- **Node.js 18+** — for the frontend

---

### 1. Start the Backend

Double-click `start_backend.bat` **or** run manually:

```bat
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at: http://localhost:8000  
Swagger UI (API docs): http://localhost:8000/docs

---

### 2. Configure AI (Optional)

For real AI-powered evaluation, copy `.env.example` to `.env` and add your OpenAI key:

```
cd backend
copy .env.example .env
# Edit .env and replace sk-your-key-here with your actual key
```

> **Without an API key**, the app still works using a smart keyword-matching heuristic evaluator.

---

### 3. Start the Frontend

Double-click `start_frontend.bat` **or** run manually:

```bat
cd frontend
npm install
npm run dev
```

The app will be available at: http://localhost:5173

---

## Features

| Feature | Description |
|---------|-------------|
| 🎯 Role Selection | Frontend, Backend, Data Science, System Design, Behavioral |
| 🎤 Voice Input | Speak your answers using the Web Speech API (Chrome/Edge) |
| 🤖 AI Evaluation | GPT-4o-mini scores Correctness, Confidence, and Completeness |
| 📊 Radar Chart | Multi-dimensional performance visualization after each session |
| 💡 Feedback | Detailed coaching tips and ideal answer hints per question |
| 🔑 Keyword Analysis | Visual hit/miss chips for expected technical keywords |

## Project Structure

```
ai-interview-simulator/
├── backend/
│   ├── main.py               # FastAPI entrypoint
│   ├── requirements.txt
│   ├── .env.example
│   ├── routers/
│   │   └── interview.py      # All API routes
│   ├── services/
│   │   ├── question_bank.py  # 60+ curated questions
│   │   └── evaluator.py      # OpenAI + heuristic eval
│   └── models/
│       └── schemas.py        # Pydantic models
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css          # Design system
        ├── pages/
        │   ├── Home.jsx       # Landing + role selector
        │   ├── Interview.jsx  # Question + answer UI
        │   └── Results.jsx    # Score + radar chart
        ├── components/
        │   ├── RoleCard.jsx
        │   ├── VoiceInput.jsx
        │   ├── FeedbackPanel.jsx
        │   └── ScoreChart.jsx
        └── services/
            └── api.js         # Axios wrapper
```
