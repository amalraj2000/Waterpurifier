# Techno Water Solution website

React + Vite + Tailwind front end, with a small Express API and a Turso (libSQL) database
for the admin dashboard.

## Run locally
1. Copy `.env.example` to `.env` and fill it in (Turso URL + token, `SESSION_SECRET`, first admin login).
2. `npm install`
3. `npm run dev` starts the API (port 8787) and the site (port 5173, `/api` is proxied).
4. Admin dashboard: http://localhost:5173/admin

`.env` holds secrets and is git-ignored. Never commit it.

## Production
`npm run build`, then `npm start` (serves the site and API together; needs a Node host with the same env vars).

## Admin dashboard
Sign in at `/admin` to add, edit, hide or delete categories and products, set status
(Active / Out of stock / Draft), and upload photos. Changes show on the home page straight away.
Site-wide text (contact details, offers, FAQs) is still edited in `src/config/site.js`.
