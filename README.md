# Vite + React with MongoDB

Comments app: React calls `/api/comments`, a Vercel Function that stores the comments in MongoDB.

## Running locally

```bash
docker compose up -d
cp .env.example .env.local
pnpm install
pnpm dev
```

The Vite dev server also serves `api/comments.ts`, so no Vercel account is needed.

## Vercel

Set `MONGO_STORAGE_MONGODB_URI` (MongoDB Atlas) and `MONGODB_DATABASE` in the project's environment variables, then deploy.

## Endpoints

| Method | URL | Description |
|---|---|---|
| GET | `/api/comments` | up to 100 comments, newest first |
| POST | `/api/comments` | `{ "text": "Hello" }`, 1 to 1000 characters |
