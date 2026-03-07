# Pushing to GitHub – Safety Checklist

## Before you push

### 1. **Never commit secrets**
- **`web/.env`** and **`web/.env.local`** must **never** be committed. They are listed in `web/.gitignore` (`.env*`), so they won’t be added if you run `git add` from the `web` folder or add the repo normally.
- Do **not** remove or change the `.env*` line in `web/.gitignore`.
- Never put real values in **`web/.env.example`** – only placeholders (e.g. `sk-...`, `tvly-...`).

### 2. **Confirm .env is ignored**
From the repo root:
```bash
cd web
git check-ignore -v .env
```
You should see: `web/.gitignore:34:.env*	.env`. If `.env` is not ignored, do **not** push until it is.

### 3. **What is safe to push**
- All source code under **`web/src`** (no secrets; uses `process.env.OPENAI_API_KEY` etc.).
- **`web/.env.example`** (placeholders only).
- **`web/package.json`**, **next.config.ts**, **tailwind.config.ts**, Prisma schema, etc.
- **Docs** under `web/docs/`.

### 4. **If you already pushed .env by mistake**
- **Rotate every secret immediately**: new OpenAI API key, new Tavily key, new database password, new `NEXTAUTH_SECRET`.
- Remove `.env` from the repo and purge it from history (e.g. `git filter-branch` or BFG Repo-Cleaner), then force-push. Treat the old keys as compromised.

### 5. **Optional: private repo**
For extra safety, create the GitHub repo as **Private** so only you (and collaborators you add) can see it.

## Quick check before first push
```bash
cd web
git status
# Ensure .env does NOT appear in "Changes to be committed" or "Untracked files"
```
