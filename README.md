# Frontend

This is the Vercel-targeted Next.js frontend for Face-Me.

## What It Handles

- cookie-backed session bootstrapping
- relative `/api/*` browser calls
- Google OAuth kickoff via backend `/api/auth/oauth/google`
- upload initiate -> upload -> complete orchestration
- gallery and dashboard views using backend-provided asset URLs
- Vercel-to-backend proxying through `API_ORIGIN`

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `API_ORIGIN` to the backend API origin. For local development:

```bash
API_ORIGIN=http://localhost:8000
```

The app now:

- uses cookie-based auth instead of `localStorage` bearer tokens
- calls only relative `/api/*` routes from the browser
- expects backend-provided asset URLs for images and face crops
- uses a 3-step upload flow: initiate -> upload -> complete

## Environment Variables

Required:

- `API_ORIGIN`

Use:

- local: `http://localhost:8000`
- Vercel preview: your staging Azure API origin
- Vercel production: your production Azure API origin

## Checks

```bash
npm run lint
npm run build
```

## Deployment

- Deploy this repo to Vercel.
- Use the repo root as the Vercel project root.
- Configure `API_ORIGIN` per environment:
  - preview -> staging Azure API
  - production -> production Azure API
- Use Vercel Git integration for deployments.

CI for this repo lives in `.github/workflows/ci.yml`.
