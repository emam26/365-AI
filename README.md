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

Open http://localhost:8000. Browser Python uses Pyodide from a CDN; use local Python for advanced or offline exercises. Progress is saved in browser-local IndexedDB, with migration from localStorage and a localStorage fallback. Export backups regularly; browser data can be lost. No Neon database is connected yet.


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
- Download exercises directly from the practice screen. GitHub submission tracking is no longer part of the academy; existing records remain in progress backups for compatibility.
- Toggle between the neutral-earth light theme and ash-charcoal dark theme using the header button. The preference and study history are saved with the existing browser-local progress.

## Learning retention and practical labs

- Recall mode asks learners to explain concepts before seeing references; spaced review uses 1, 3, 7, 14 and 30-day intervals (self-rated).
- Daily revision combines missed quiz/recall items and coding test failures. Independent mode hides hints and shows a single example, but all local tests still run; it is not a protected exam.
- 13 weekly executable transfer challenges and 6 integrated local labs are available in Assessments. Labs supply starter code, acceptance tests and a local run guide. Test output is self-reported; no claim of production readiness.
- To validate the six lab reference implementations: `python -m pip install fastapi==0.115.12 httpx==0.28.1 scikit-learn==1.6.1` then `node tests/labs.cjs`.

## Visual foundations

67 expanded diagram-first theory lessons integrated into the Topics page with 292 sequential diagram states cover DBMS, application architecture, system design and AI architecture. Each has a detailed explanation, worked example, common misconception, self-explanation prompt with reference answer, objective recall check, spaced revision and a link to a relevant coding topic. Browse nine independent subject categories or select the 90-day roadmap for a sequenced coding plan; search both coding and theory globally. Every lesson has exactly one home subject; cross-topic references remain navigation links, not duplicate lessons. The roadmap is a separate schedule, and global search can find any topic. Foundation quiz performance is tracked separately from the core 90-topic curriculum. System design has 24 sequenced lessons with estimated study times, difficulty levels, and 120 original diagram states. All System design subject lessons use original paper-style diagrams with hand-ink-inspired vector symbols, hatching, annotated links, cache/queue and failure states, consistent hash rings with computed ownership shares, token-bucket states and percentile visuals. DSA uses its previous diagram style. Topic selection is informed by DesigningSystems.dev; references are linked in the lessons. Diagrams are simplified conceptual examples, not exact descriptions of every database or infrastructure implementation.


### Data structures and algorithms

Select Topics → Backend engineering for DSA, DBMS & SQL, computer networks and backend engineering lessons. DSA retains its 21 original step-by-step visual theory lessons, seven coding foundations, recall checks and directly linked categories in the existing 500-problem LeetCode tracker. Search DSA, DBMS, SQL or computer networks to locate focused material. System design remains independent. The 90-topic core curriculum remains unchanged.
