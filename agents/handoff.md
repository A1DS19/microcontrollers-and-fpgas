# Where we left off
_2027-01-01 (Benchbook course roadmap and study tools)_

## This session
- Reorganized [Benchbook](http://127.0.0.1:4321/) into one sequence of 13 courses.
  Each step explains what to learn, how to check readiness and how the next course builds on it.
  The owner removed the project roadmap and skill map.
- Paired 14 books with the relevant courses, with specific reading guidance. Kept 26 optional
  resources folded under their courses. Search by book or author finds matching steps.
  Old Courses and Books bookmarks redirect to the roadmap.
- Removed the Assembly Sections viewer. Tools retains number conversion, bitwise operations
  and conversion practice. The original STM32 lessons are intact.
- Added shared AGENTS.md instructions and startup hooks for Codex, Claude Code and Gemini CLI.

## State
- Work is uncommitted on `docs/project-based-learning`. Preserve local changes. The site,
  launcher and hook files are untracked, as are unrelated browser artifacts and three STM32 PDFs.
  The assembly lessons through lesson 21 were previously committed in `d2dde9d`.
- Astro diagnostics and build passed, along with 8 browser tests and 4 launcher tests.
  Checked desktop and phone layouts. Fresh client sessions may require hook trust.
- Edit `site/src/lib/guide.ts` for order and pairings and `site/src/lib/library.ts` for links.
  Progress uses course IDs in browser-local storage at the same host and port.
- Prioritize Udemy access. Personal Plan availability can change. EmbeddedExpertIO is a
  public reference only. NUCLEO-L476RG is on hand. NUCLEO-F411RE is planned for later.

## Next session
1. Open the roadmap once per AGENTS.md. Avoid opening a second tab if the hook ran.
2. Resume at the first unchecked course. For ARM GNU Assembly, lesson 21 is the last
   confirmed local exercise (GPIO blink). Check the learner’s actual Udemy position before
   assuming which lecture is next.
3. For GPIO, predict the effect of BIC and ORR, then compare the corresponding C register
   writes in Gbati’s Bare-Metal Embedded C Programming. Check L476 clock and reset assumptions
   against the instructor’s F411 examples. Keep explanations simple.
