# Personal Portfolio Backend

FastAPI backend that serves portfolio profile and project content from PostgreSQL.

## Run

```powershell
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

## Database setup

Configure `PostgresConn` in `.env`, then apply:

```powershell
psql "$(python -c 'import os; from dotenv import load_dotenv; load_dotenv(); print(os.getenv("PostgresConn"))')" -f migrations/001_create_portfolio_tables.sql
psql "$(python -c 'import os; from dotenv import load_dotenv; load_dotenv(); print(os.getenv("PostgresConn"))')" -f migrations/002_seed_portfolio_content.sql
```

## API

- `GET /api/portfolio/home`
- `GET /health`

## Structure

```text
app/
  api/routes/
  core/db/
  constants/
  repositories/
  schemas/
  services/
  main.py
migrations/
tests/
```
