# Aria Balaei — Portfolio (Next.js)

This repository is a small, fun Next.js portfolio scaffold. It includes a simple contact API route and a playful UI.

How to run locally (Windows, PowerShell):

1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm run dev
```

Open http://localhost:3000 in your browser.

Notes:
- The contact form posts to `/api/contact` which supports SMTP sending via environment variables (see `.env.example`). If SMTP isn't configured the server logs messages and returns success.
- Add or replace projects in `data/projects.json` and update styles in `styles/globals.css`.

Deployment & CI

This repo includes a GitHub Actions workflow at `.github/workflows/ci.yml` that installs dependencies and builds the site on pushes and pull requests to `main`.

To deploy to Vercel (recommended):
1. Connect the GitHub repo to Vercel and set the build command to `npm run build` (Vercel auto-detects Next.js normally).
2. Add the environment variables from `.env.example` (for SMTP/email) in the Vercel dashboard.

Environment variables

Create a `.env.local` (for local development) or set variables in your host with these keys if you want email delivery:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- `CONTACT_TO` — where contact messages should be delivered

SendGrid (optional)
-------------------
You can also use SendGrid. If `SENDGRID_API_KEY` is set the API will try SendGrid first. Set these if you want SendGrid:

- `SENDGRID_API_KEY`
- `SENDGRID_FROM` (optional)
- `SENDGRID_TO` (optional; falls back to `CONTACT_TO`)

If you don't provide SMTP or SendGrid variables, the contact form will log messages on the server and return success.

Adding projects

Edit `data/projects.json` and add entries with unique `id` fields. The homepage lists items from there and each item links to `/projects/{id}`.
