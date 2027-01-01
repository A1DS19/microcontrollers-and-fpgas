# Microcontrollers and FPGAs

[Benchbook](http://127.0.0.1:4321/) shows one ordered course sequence.
Open the next course, check the skill needed to continue, and mark it complete.
Each course includes suggested reading and optional resources. Search for a book or author to
find the matching courses. Tools covers number bases, bitwise operations and conversion practice.

## Run the site

Use Node.js 22.23.4 or newer and npm. From the repository root run

```sh
cd site
npm ci
npm run dev -- --host 127.0.0.1 --port 4321
```

Open [http://127.0.0.1:4321/](http://127.0.0.1:4321/). Use Ctrl+K or Command+K to search.
Progress and theme stay in this browser's local storage. Use the same host and port to
keep them. Clearing site data removes them.

## Session startup

Codex uses `AGENTS.md`. Claude Code and Gemini CLI import it through their own instruction
files. On a fresh local session their project hooks call `scripts/open_roadmap.py`.
Review the hooks when prompted. In Codex, use `/hooks` to trust the project hook.

With Python 3 and the site dependencies installed, the launcher checks port 4321, starts
Astro when necessary and opens the system browser on Linux or macOS. It skips headless Linux,
CI, resume and compaction. Set `BENCHBOOK_NO_OPEN=1` to opt out. Run
`python3 scripts/open_roadmap.py` to open it manually.

## Maintain the site

Edit [course order and readiness checks](site/src/lib/guide.ts) and
[course and book links](site/src/lib/library.ts). Keep course IDs stable for saved progress.
Add reading notes and optional resources to each course in the sequence.
Astro generates a static site in `site/dist/`. Tailwind handles styling and React islands
use shadcn/ui for search and checklists.

Test the launchers from the repository root with `python3 -B -m unittest discover -s scripts`.
Run these commands from `site/` to check types, install the test browser once, then build
and test the production pages.

```sh
npm run check
npx playwright install chromium
npm test
```

Keep each hardware project self-contained with its own build and test instructions.
The assembly course uses CubeIDE. Keep command-line checks in temporary copies so they
cannot overwrite IDE build outputs.
