After each save point, push it to GitHub.
The AI key comes from getKey().
OpenAI model: gpt-5.6-luna

## E-RideSafe web Version 1

- Browser app built with plain HTML, CSS, and JavaScript.
- MVP screens: timely demo alerts, sample hotspot map, rules, traffic updates, emergency help, and protected Ask AI.
- Sample data saves in browser localStorage through `storage.js` only.
- The key stays on the Node server in `server/web-server.js`; the page never receives it.
- Saves on this computer only for now.

## Run

One command from the project folder:

`node server/web-server.js`

Then open `http://127.0.0.1:3000`.

## What is next

Replace made-up sample records with verified local data, add official local traffic updates and bike-shop contacts, review privacy with a parent/teacher/qualified adult, and test the competition video flow.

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
