# LexiScore

Development workspace for **LexiScore**, structured as two top-level applications:

- `frontend/` — React + TypeScript + Vite + Tailwind CSS
- `backend/` — Python + FastAPI

## Prerequisites

- Node.js 20+ (and npm)
- Python 3.11+

## Getting Started

### Frontend (`http://localhost:5173`)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Backend (`http://localhost:8000`)

```bash
cd backend
cp .env.example .env
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Verify the backend is running by visiting `http://localhost:8000/health` (returns `{"status": "ok"}`).

## Project Structure

```text
.
├── .gitignore
├── README.md
├── frontend/
│   ├── .env.example
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── types/
└── backend/
    ├── .env.example
    ├── requirements.txt
    └── app/
        ├── main.py
        ├── api/
        ├── core/
        ├── models/
        ├── schemas/
        └── services/
```
