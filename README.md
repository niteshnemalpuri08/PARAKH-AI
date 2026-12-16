# PARAKH AI — Automated Data Intelligence & Predictive Analytics Platform

PARAKH AI is an end-to-end Data Science & Predictive Analytics platform built with **React + Tailwind + Plotly.js**, **FastAPI**, **PostgreSQL (`JSONB` + Alembic)**, **Scikit-learn Pipelines**, **XGBoost / LightGBM**, **SHAP**, **ReportLab**, and an **LLM API**.

## Documentation
- [Product Requirements Document (PRD)](documentation/PRD.md)
- [System Architecture & Folder Structure](documentation/ARCHITECTURE.md)
- [Module List & Functional Breakdown](documentation/MODULES.md)
- [Development Roadmap](documentation/ROADMAP.md)

## Quick Start

### 1. Database (PostgreSQL)
Create a PostgreSQL database named `parakhai` (or start via Docker Compose):
```bash
docker compose up -d db
```

### 2. Backend (FastAPI + Alembic)
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```
API docs will be available at `http://localhost:8000/docs`.

### 3. Frontend (React + Vite + Tailwind)
```bash
cd frontend
npm install
npm run dev
```
App will be available at `http://localhost:5173`.
