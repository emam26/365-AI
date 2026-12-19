# AI Engineer 365

A practice-first 90-day AI engineering academy and daily practice repository.

- `website/`: static academy source. Serve this directory with a local web server, or deploy it using a static hosting provider.
- `practice/`: independently written daily exercises, tests, and reflections.
- **[Open the AI Engineer 365 academy](https://emam26.github.io/365-AI/)** (GitHub Pages; available after the first successful deployment).

The curriculum starts with programming fundamentals. Solve the 500 LeetCode problems on LeetCode itself and log progress in the academy.

## Deploy the academy

The GitHub Pages workflow publishes only `website/`. In repository Settings → Pages, choose **GitHub Actions** as the source. Then run **Deploy academy to GitHub Pages** from the Actions tab. Future changes to the website on main redeploy it; practice-only commits do not.

No backend, database, environment variables, or paid hosting is required for the static version.

## Run locally

```bash
python -m http.server 8000 --directory website
```

Open http://localhost:8000. Browser Python uses Pyodide from a CDN; use local Python for advanced or offline exercises. Progress is saved in browser-local IndexedDB, with migration from localStorage and a localStorage fallback. Export backups regularly; browser data can be lost. GitHub activity in the academy is currently manually logged rather than automatically verified. No Neon database is connected yet.


See [CURRICULUM.md](CURRICULUM.md) for research and design decisions. The enhanced academy includes 296 assignment choices, 89 beginner browser exercises with 222 reference tests, and 23 code-linked math drills. Advanced local work requires independently reported evidence.

## Progress across devices

Learning data remains in each browser's IndexedDB. Use Export Progress on one device and Import Progress on another to transfer a full snapshot. Import replaces the receiving device's local progress, so export a backup first. Automatic syncing and user accounts are not implemented. The website source and practice repository are public; your browser-local progress is not published automatically.


## Interactive learning update

- Search all 90 topics, browse collapsible course outline, and move through individual concepts with reviewed markers.
- Learn, Visualize, Practice and Quiz lesson tabs. Each topic includes its existing plain-language examples, a downloadable reference sheet, and quiz checks. There are 108 objective quiz questions across all 90 topics.
- 24 adjustable, step-by-step simulations; other topics use worked examples rather than pretending to have a simulator.
- 21 additional runnable programming drills and 5 debugging challenges (68 new assertions); the original three core exercises per topic remain the basis of the existing progress percentage.
- Spaced review for quiz questions; more technical scenario prompts and independent assessment challenges. No career tracker or country-specific job preparation.
- Site assets can be cached by a service worker on HTTPS or localhost. First load needs a connection; Python runtime, external links and local packages are not guaranteed offline.

Run the data and reference-solutions test locally:

```bash
node tests/learning-data.cjs
```

This test checks content coverage, reference solutions using installed Python, generated views, and compatibility of core progress. For the browser smoke test, install Playwright and its Chromium browser, start the local server on port 8765, then run `node tests/learning-ui.cjs`. Set `CHROMIUM_PATH` only if using an installed compatible Chromium. Browser smoke testing, Pyodide execution, offline behavior and device layout still require validation on a real browser.

### Study days and themes
- The curriculum topic number is independent of the study-day count. A local calendar date is recorded on a study action (e.g. reviewing a concept, answering a quiz, writing code or saving exercise evidence). Browsing, switching themes, and skipped calendar dates do not add days.
- GitHub exports use the recorded study-day number and the selected topic within that day, for example `practice/day-001/topic-002/`. Previous topic-based commit logs are retained separately. Older progress does not have reliable activity dates, so study days start recording with this update instead of inventing past dates.
- Toggle between the neutral-earth light theme and ash-charcoal dark theme using the header button. The preference and study history are saved with the existing browser-local progress.
