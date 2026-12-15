# Study & Career Companion — ZIP contents

## Included
- BGE 1st–4th year roadmap
- BCS general-cadre study guide
- Computer skills roadmap from digital basics to introductory bioinformatics
- Daily checklist, notes and local progress tracking
- Jobs and scholarship official starting links plus Google News RSS search links
- 30-day Quran reading schedule (surah/ayah references)
- Daily rotating hadith / Islamic learning items with source references
- Bangla/English interface, Dark/Light theme
- PWA manifest and service worker for basic offline app-shell caching

## Run on Android
1. Extract this ZIP.
2. Upload the folder to a static HTTPS host such as GitHub Pages, or run a local static web server.
3. Open the HTTPS site in Chrome.
4. Chrome menu (⋮) → Add to Home screen / Install app.

Opening `index.html` directly with `file://` may prevent PWA installation and offline caching. PWA requires HTTPS or localhost.

## Important limitations
- This is a static client-side app. Job and scholarship links open live external sources; Google News RSS links open search feeds. This package does not run a server-side daily crawler, verify vacancies, send push notifications, or guarantee a daily alert. For automated daily notifications, add a hosted backend / scheduled GitHub Actions workflow and configure it after publishing.
- Scholarship and job eligibility/deadlines change. Always verify the original official circular and the institution's requirements.
- Progress and notes are stored in this browser's localStorage. They do not sync across devices and may be lost if browser data is cleared.
- Quran schedule is a reading plan, not a complete translation. Read from a trusted Quran edition and verify surah/ayah references.
- Hadith translations are brief Bengali renderings; consult the cited original collections and a qualified scholar for full context. General Islamic reminders are not fatwas. For personal fiqh questions, consult a trusted qualified scholar.

## Files
- index.html — app shell
- style.css — responsive design and themes
- app.js — content and interactions
- manifest.json — install metadata
- service-worker.js — basic offline caching
