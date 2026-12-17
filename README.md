# AI Engineer 365

A practice-first 90-day AI engineering academy and daily practice repository.

- `website/`: static academy source. Serve this directory with a local web server, or deploy it using a static hosting provider.
- `practice/`: independently written daily exercises, tests, and reflections.
- [Open the private learning academy](https://ai-engineer-365-academy.happyskunk512.chatgpt.site).

The curriculum starts with programming fundamentals. Solve the 500 LeetCode problems on LeetCode itself and log progress in the academy.

## Run locally

```bash
python -m http.server 8000 --directory website
```

Open http://localhost:8000. Browser Python uses Pyodide from a CDN; use local Python for advanced or offline exercises. Progress is saved in browser-local IndexedDB, with migration from localStorage and a localStorage fallback. Export backups regularly; browser data can be lost. GitHub activity in the academy is currently manually logged rather than automatically verified. No Neon database is connected yet.


See [CURRICULUM.md](CURRICULUM.md) for research and design decisions. The enhanced academy includes 270 assignment choices, 63 beginner browser exercises with 154 reference tests, and 23 code-linked math drills. Advanced local work requires independently reported evidence.
