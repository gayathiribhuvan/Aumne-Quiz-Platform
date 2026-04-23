@echo off
echo Starting backend...
start "Backend" cmd /k "cd backend && call env\Scripts\activate && uvicorn app.main:app --reload --port 8001"

echo Starting frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo Done. Backend will be available at http://localhost:8000
echo Frontend will be available at http://localhost:5173
