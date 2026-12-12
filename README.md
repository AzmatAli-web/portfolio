# Azmat Ali — Portfolio

A responsive React portfolio inspired by an expressive, character-led creative portfolio reference. Built with React and Vite, with original SVG artwork and CSS interface illustrations.

## Run locally

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

## Features

- Cursor-following illustrated character with a clickable expression toggle.
- Responsive layouts, project category filters, and scroll reveals.
- Selected GitHub projects with original illustrative project covers (not screenshots).
- Email links and clipboard copy using the browser Clipboard API.
- Keyboard focus styles, skip navigation, and reduced-motion support.

## Content

Main content and project links are in `src/App.jsx`. Styles are in `src/App.css` and `src/index.css`. The existing photo is in `public/images/azmat.jpeg`. Google Fonts has local system-font fallbacks.

The contact section opens the visitor’s email client; there is no message-submission backend. The illustrated character is a lightweight SVG, not a 3D model. Unused legacy components remain available in `src/components` for reference and are not imported by the new app.

## Azmat’s Assistant

The floating React chat widget posts to the server-only Vercel Function at `/api/chat`.
Set `GEMINI_API_KEY` in **azmat-portfolio → Settings → Environment Variables** for Production (and Preview if desired), then redeploy. Optional `GEMINI_MODEL` overrides the default `gemini-3.5-flash-lite` with a text model available to your Google project. Provider credentials are never imported into React or sent to browsers.

The trusted portfolio facts and deterministic FAQ fallback live in `server/profile.js`. No database or vector store is required. Missing configuration, quota exhaustion, or provider failures produce a clearly labelled **Portfolio guide** response rather than pretending that AI answered. The widget keeps conversations in React memory only; reloading clears them. When connected, bounded questions and history go to Google for replies. This app does not save transcripts or log request bodies; platform/provider logging and retention remain subject to their policies.

The API validates same-origin browser requests, limits request bytes (16 KB), question length (1,000 characters), history (three exchanges), output (500 tokens / 2,200 characters), and upstream time (18 seconds). It includes best-effort throttling of 8 requests per IP per minute and 60 total per minute **per warm instance**. These in-memory counters reset on cold starts and do not coordinate across instances; they are not a reliable global quota or spending cap. For public traffic, configure a Vercel Firewall rate-limit rule for POST `/api/chat` or a shared rate-limit store, and review your Google project quota/billing limits. Origin checks alone cannot stop non-browser clients. No paid services are provisioned by this change.

Run backend regressions with `node --test tests/chat.test.js`. To test frontend and server together locally use `npx vercel dev` with a private `.env.local`; `npm run dev` serves the Vite frontend only.
