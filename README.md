# RADWAN STUDIO — AI Message Rewriter (Vercel)

## What this includes
- `index.html` — your full website (with phone field + AI message rewrite UI)
- `api/rewrite.js` — Vercel Serverless Function that calls OpenAI securely

## Deploy on Vercel
1) Create a new project in Vercel and import/upload this folder.
2) In Vercel → Project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your OpenAI key
   - (optional) `OPENAI_MODEL` = e.g. `gpt-5-mini`
3) Redeploy.

## How the AI button works
The site calls:
- `POST /api/rewrite`

The serverless function uses your env var `OPENAI_API_KEY` (never exposed in the browser) to rewrite the message.

## Local test (optional)
- Install Vercel CLI:
  - `npm i -g vercel`
- Run:
  - `vercel dev`
- Open the local URL printed in the terminal.
