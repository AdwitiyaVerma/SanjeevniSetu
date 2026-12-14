# Sanjeevni Setu — Backend

Lightweight **FastAPI + SQLite** backend for the Sanjeevni Setu mobile app.

## Local Setup (Windows PowerShell)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

- API docs (Swagger UI): `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/health`

## Running Tests

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest
```
