After each save point, push it to GitHub.
The AI key comes from getKey().
OpenAI model: gpt-5.6-luna

## E-RideSafe web Version 1

- Browser app built with plain HTML, CSS, and JavaScript.
- MVP screens: timely demo alerts, sample hotspot map, rules, traffic updates, emergency help, and protected Ask AI.
- Local rules now include a California state e-bike baseline with official DMV links and a city/county verification warning.
- Local contacts now include 911, California Highway Patrol non-emergency help, a local CHP-office search, and a nearby bike-shop search.
- Sample data saves in browser localStorage through `storage.js` only.
- The key stays on the Node server in `server/web-server.js`; the page never receives it.
- Saves on this computer only for now.

## Put it online with Vercel

- The page is served from the project root by Vercel.
- `api/ask.js` is the Vercel server function for the AI request. It uses the same shared server code as local development.
- In Vercel project settings, add these **server-only** Environment Variables for Production (and Preview, if needed): `KEYGEN_URL` and `KEYGEN_TOKEN`.
- No OpenAI key is configured in Vercel. The server calls `getKey()` to obtain it at request time, and the browser never receives it.
- Keep `.env` local and ignored by Git. Do not add either secret to source files or commit them.
- No database or other Vercel setting is needed. Browser localStorage remains the storage for now.
- Deploy from the connected GitHub repository or run `vercel` in the project folder, then open the deployment URL.

## Run

One command from the project folder:

`node server/web-server.js`

Then open `http://127.0.0.1:3000`.

## What is next

Replace made-up sample records with verified local data, review privacy with a parent/teacher/qualified adult, and test the competition video flow.

## Maybe Later

- Teen-specific safety tips.
- Report a new accident location.
- Notification preferences.
- Safety-tip history.
- Pre-ride check reminders.
- Safe-riding habits list.
- Feedback on notification accuracy.
- Notification time preferences.
- Temporarily disable notifications when not riding.
- Night visibility tips.
