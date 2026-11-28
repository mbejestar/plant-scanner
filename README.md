# AgriGuard SA

Mobile-first agricultural decision support for South African farmers, gardeners and extension officers.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:3000`.

## Environment

- `GEMINI_API_KEY`: optional Gemini API key used by the adviser and crop endpoints.
- `VITE_GOOGLE_MAPS_API_KEY`: optional Google Maps browser key.
- `PORT`: server port; defaults to `3000`.

Without a Gemini key, the server returns explicit offline fallback guidance rather than failing at startup.

## Commands

```powershell
npm run dev
npm run lint
npm run build
npm run start
```

The development server serves Vite and the `/api/*` routes together. `npm run start` expects a production build in `dist/`.

## Current prototype boundaries

- Authentication and community data are in-memory and reset when the server restarts.
- OTP delivery is demo-mode unless an SMS provider is integrated.
- Screening and triage outputs are decision support, not laboratory or veterinary diagnosis.
- Weather and threat values must be replaced with verified live feeds before production use.

## Sample accounts

For prototype sign-in, use any sample account from the account modal with password:

```text
AgriGuard123!
```
