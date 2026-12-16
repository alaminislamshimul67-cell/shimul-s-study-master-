# Study & Career Companion — Updated Learning Resources Edition

## What's included
- Bangla / English interface and Dark / Light theme
- BGE 1st–4th year roadmap and BCS general-cadre guide
- Computer skills roadmap and an 8-week beginner learning plan
- NEW: Learning Resources Library with direct links for English, computer basics, BGE, research, bioinformatics, Python, BCS, and MSc scholarships
- NEW: Built-in Study Notes & Video Classes section with 9 beginner lessons across BGE, English grammar, computer basics, BCS foundation, and research skills
- Each built-in lesson includes easy notes, a topic-specific YouTube video search, two MCQs with instant feedback, completion tracking, and a personal notes box
- Daily checklist, notes and local progress tracking
- NEW: Automatic job and scholarship headline feed via GitHub Actions (every 12 hours, plus manual run)
- Jobs and scholarship official starting links
- Quran reading schedule and daily Islamic learning items
- PWA manifest and service worker for basic offline app-shell caching

## Publish to your existing GitHub Pages website
1. Download and extract this ZIP on your computer.
2. Open your existing GitHub repository (the repository connected to your Study & Career Companion Pages site).
3. Replace the existing `index.html`, `style.css`, `app.js`, `manifest.json`, `service-worker.js`, `lessons.js`, and `README.md` with the files from this ZIP. Keep the existing repository and its Pages settings; do not create a new repository.
4. Commit the changes. Wait for GitHub Pages to deploy.
5. Open your site in Chrome and refresh. If the old version remains, clear that site's cached data or open it in an Incognito tab once.

## Test locally
For a quick preview, open `index.html`. Some PWA/offline features require HTTPS or localhost. For installation, publish to GitHub Pages, open the HTTPS site in Chrome, then use the browser menu → Install app / Add to Home screen.

## Important limitations
- The built-in starter notes are included in `lessons.js`; video buttons open relevant YouTube search results (they are not downloaded or hosted inside the ZIP). Course content and free/paid availability may change; check each provider.
- The app does not automatically download third-party lessons or verify job/scholarship announcements. It does not send push notifications or run an automated daily crawler.
- Always prioritize your university course outline, teachers' instructions, and prescribed BGE textbooks. For BCS, the latest BPSC circular and syllabus are authoritative.
- Progress and notes are stored in this browser only and do not sync across devices.
- Quran schedule is a sample reading plan, not a complete translation. Hadith items are short learning notes; consult trusted scholars for specific religious rulings.


## Automatic job & scholarship updates
- The GitHub Actions workflow at `.github/workflows/update-news.yml` runs every 12 hours and can also be started manually from the repository's Actions tab.
- `scripts/update_news.py` collects headline links from Google News RSS search feeds and writes `updates.json`; the Career page displays the latest collected items.
- After uploading these files, open GitHub repository → Settings → Actions → General → Workflow permissions. Choose **Read and write permissions** and save. (The workflow also declares `contents: write`.)
- Then open Actions → **Update jobs and scholarships** → Run workflow to test the first update. Ensure GitHub Pages deploys the changed `updates.json`.
- This is an RSS headline aggregator, not an official verification service. Results may be irrelevant or incomplete. Always open the original employer/university/scholarship notice to verify eligibility, deadline and funding. It does not send phone push notifications.
