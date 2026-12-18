# NEXTA

NEXTA is an adaptive learning platform for middle-school students, designed around prerequisite mastery, personalized learning routes, and teacher coaching.

## Initial scope
- Middle-school core subjects: Japanese, mathematics, English, science, and social studies
- Student learning dashboard and learning activities
- Prerequisite-aware unit graph and adaptive route prototype
- Step-by-step AI hints and explanations powered by Gemini (server-side only)
- Teacher progress dashboard foundation

## Run locally
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload
```

Open http://127.0.0.1:8000.

## Environment variables
- `GEMINI_API_KEY`: Google Gemini API key. Keep this secret and set it in Render Environment; never commit it to GitHub.
- `GEMINI_MODEL`: optional model name; defaults to `gemini-2.5-flash`.

## Deploy to Render
This repository includes `render.yaml`. Create a Blueprint from this repository in Render. Add `GEMINI_API_KEY` in the service environment before using AI tutoring.

## Current prototype status
The first release uses sample learning data in the application. Persistent accounts, student records, curriculum authoring, and production-grade adaptive recommendations will be added in later phases.