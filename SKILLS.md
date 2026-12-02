# Engineering & Security Guardrails (PROMPT2WEB)

## 01 Injection & Input
- Always use parameterized SQL queries (`$1`, `$2`) with the `pg` library; never concatenate user input into SQL strings.
- Validate required request body fields in `/api` routes and trim text inputs before saving.

## 02 Auth & Access
- Keep all database connections (`DATABASE_URL`) and AI keys (`GROQ_API_KEY`) strictly inside `/api` serverless functions; never expose secrets in `/src` frontend code.
- If user login/roles are part of the theme, protect write/admin endpoints cleanly; otherwise allow frictionless demo access without broken auth walls.

## 03 Secrets & Tokens
- Load all secrets via `process.env` from `.env`.
- Always include `.env` in `.gitignore` and create `.env.example` with blank placeholders. Never hardcode API keys or passwords anywhere.

## 04 Config & Hygiene
- Wrap every `/api` handler in `try/catch` blocks returning clean JSON errors (`400` for invalid input, `500` for server errors).
- Include `vercel.json` to rewrite all non-`/api` frontend routes to `/index.html` and keep components modular with zero unused code.
