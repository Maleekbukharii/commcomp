# MarketPilot AI backend

A small FastAPI app that checks a product brief, builds a report and saves it
as a JSON file in `reports/`. Reports are **placeholders** for now: only the
price, cost and budget are the user's own.

## Set up (once)

Needs Python 3.11 or newer. In PowerShell, from this folder:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements-dev.txt
```

## Run

```powershell
.venv\Scripts\python -m uvicorn app.main:app --reload --port 8000
```

- API: http://127.0.0.1:8000/api/health
- Interactive docs: http://127.0.0.1:8000/docs

## Test

```powershell
.venv\Scripts\python -m pytest
```

## Endpoints

| Method and path | What it does |
|---|---|
| `GET /api/health` | Confirms the server is running |
| `POST /api/analyze` | Checks a brief, saves the analysis and returns it (201) |
| `GET /api/analyses` | Lists saved analyses, newest first |
| `GET /api/analyses/{analysis_id}` | Returns one analysis, or 404 |

Errors always look like
`{"detail": "...", "errors": [{"field": "sellingPrice", "message": "..."}]}`.

## Where things are

| File | Job |
|---|---|
| `app/main.py` | Creates the app and sets up CORS |
| `app/routes.py` | The endpoints |
| `app/models.py` | Data shapes and validation rules |
| `app/analyzer.py` | Builds the placeholder report. Replace this in a later phase |
| `app/storage.py` | Reads and writes the JSON files |
| `app/errors.py` | Gives every error the same shape |
| `app/config.py` | Folder paths and allowed frontend addresses |
