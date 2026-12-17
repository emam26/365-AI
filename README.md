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


See [CURRICULUM.md](CURRICULUM.md) for research and design decisions. The enhanced academy includes 270 assignment choices, 63 beginner browser exercises with 154 reference tests, and 23 code-linked math drills. Advanced local work requires independently reported evidence.

## Progress across devices

Learning data remains in each browser's IndexedDB. Use Export Progress on one device and Import Progress on another to transfer a full snapshot. Import replaces the receiving device's local progress, so export a backup first. Automatic syncing and user accounts are not implemented. The website source and practice repository are public; your browser-local progress is not published automatically.
