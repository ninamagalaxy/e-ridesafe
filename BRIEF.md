# Project brief: E-RideSafe

## Competition

E-RideSafe is for the Presidential SI Challenge Standard Track, a national K–12 competition. The target group is high school grades 9–12. Judges score a written entry of up to 10 PDF pages and a video of up to 4 minutes. Deadlines are Dec 18 and Dec 23.

## Problem and impact

People in my community struggle with e-bike and e-scooter safety because of a lack of awareness. The impact area is safety and kindness: fewer injuries and deaths, better understanding between generations, and less reckless riding.

Evidence: In 2024, an estimated 79,300 people went to U.S. emergency rooms because of e-scooter injuries: https://www.cpsc.gov/s3fs-public/Micromobility_Products-Related_Deaths_Injuries_and_Hazard_Patterns_2017-2024.pdf?utm_source=chatgpt.com

Community feedback:

- Person A wants easy-to-understand safety presentations, posters, and short videos.
- Person B has seen students ride too fast on sidewalks and carry two people on one scooter, creating danger for pedestrians.

## Solution

The AI provides real-time safety notifications and tips when riders approach busy areas or accident hotspots. This is different from a one-time lecture because the reminder arrives at the time and place it is needed. BikeMaps.org (https://bikemaps.org/en/?utm_source=chatgpt.com) provides cycling safety information, but E-RideSafe focuses on automatic warnings, teen-friendly tips, and a community hotspot map.

## Safety and privacy plan

- Warnings may be wrong or incomplete. Use trusted records, say warnings are not guaranteed, and tell riders to follow signs and use judgment.
- Collect as little personal information as possible. Do not ask for names, home addresses, phone numbers, school schedules, or riding histories.
- Refuse requests to track another person. Include age-appropriate explanations and parent/teacher guidance.
- Consider COPPA, FERPA, and FTC children’s privacy guidance with a qualified adult before testing with children. This is not a claim of legal compliance.
- Never tell riders to look at phones while moving.
- Never share a child’s location or riding history.
- Never pretend a warning is guaranteed.
- Use friendly, respectful, age-appropriate language.

## MVP features, in order

1. Real-time safety notifications near high-risk areas.
2. Community accident hotspot map.
3. Local e-bike traffic rules and regulations.
4. Local event and traffic-pattern alerts.
5. Emergency contacts for authorities or bike shops.
6. Correct, safe AI answers to real questions.

Build only Version 1 and make each feature easy to show in a short video. Use made-up sample records only for now.

## Maybe later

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

## AI instructions

The AI talks to riders and concerned non-riders in formal but friendly language. It gives short, clear, helpful answers, usually 3–6 sentences, for safety rules, signs, traffic rules, facts, and guidelines. It uses trusted accident records, reliable traffic information, current location only when necessary, official safety rules, safety notifications, teen-friendly reminders, accuracy limitations, privacy protection, COPPA/FERPA/FTC considerations, emergency safety, and human judgment.

It must never leak private information, track another person, guarantee warnings, encourage phone use while riding, or invent answers. If it does not know, it must say so. Send this brief as the system instructions with every AI request.

## Web technical plan

- Build a simple browser app with plain HTML, CSS, and JavaScript served by Node.js.
- Save sample data in the browser with `localStorage`, with all storage logic in one small `storage.js` file so it can later be replaced by a database.
- Keep the OpenAI key on the Node server. The page calls one small server AI file, which uses `getKey()` and never sends the key to the page.
- While AI is waiting, show “Thinking…” and disable the button. Show only safe error messages to the user and log fixes on the server.
