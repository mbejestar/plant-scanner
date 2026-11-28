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

- `VITE_GOOGLE_MAPS_API_KEY`: optional Google Maps browser key.
- `PORT`: server port; defaults to `3000`.

## Commands

```powershell
npm run dev
npm run lint
npm run build
npm run start
```

The development server serves Vite and the `/api/*` routes together. `npm run start` expects a production build in `dist/`.

## Development boundaries

- Authentication and community data are in-memory and reset when the server restarts.
- OTP delivery requires an SMS provider before production use.
- Screening and triage outputs are decision support, not laboratory or veterinary diagnosis.
- Weather and threat values must be replaced with verified live feeds before production use.

## Role accounts

Use any role account from the account modal with password:

```text
AgriGuard123!
```
