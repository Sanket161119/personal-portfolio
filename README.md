# Personal Portfolio

This repository contains the portfolio UI and its Python API:

```text
frontend/  React and Vite application
backend/   FastAPI application
```

## Run locally

Start the frontend in one terminal:

```powershell
cd frontend
npm install
npm run dev
```

Start the backend in another terminal:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

Configure local backend settings in `backend/.env` using `backend/.env.example` as a reference. Do not commit `.env` or other secrets.
