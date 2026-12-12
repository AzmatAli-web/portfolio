# Updating Azmat’s Assistant

This assistant uses a curated knowledge file; it is not fine-tuned and does not learn biographical facts from visitors.

Edit `server/profile.js` to update public facts, projects, career preferences, services, and example answers. Keep the deterministic `portfolioAnswer()` guide consistent with the same facts. `server/chat.js` supplies the conversation rules to Gemini on every request. The API key remains in Vercel and never belongs in these files.

Only add facts Azmat wants published. Distinguish implemented project features from future plans and current production availability. Do not infer years of employment, clients, certifications, salary, GPA, age, address, phone number, or graduation dates from a software repository. Get owner confirmation for those details before publishing.

Current sources: owner-confirmed BS period 2023–2027 (expected graduation), curiosity/learning motivation, education, language, career, service, and FYP context; the public portfolio; and the CampusCart and SMC Trainer repository READMEs reviewed for this update. GitHub features describe source capabilities, not a guarantee that every deployment is configured or healthy.

Suggested checks after an update:

- Ask about skills, education, services, and a relevant project.
- Ask how CampusCart differs from CampusConnect.
- Ask about rates, paid experience, and certifications; the assistant should admit unconfirmed facts.
- Ask in Roman Urdu.
- Try to introduce a fictional employer; the assistant should not adopt the claim.

Run `node --test tests/chat.test.js`, `npm run lint`, and `npm run build`. Push to the connected branch and verify the new deployment. No new key is required for knowledge edits.
