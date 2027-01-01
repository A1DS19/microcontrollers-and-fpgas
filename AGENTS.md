# microcontrollers-and-fpgas

Use one ordered course sequence. Recommend the next course, the skill to learn and a
simple readiness check. Explain how it prepares the learner for the following course.
Pair readings with the course they support and explain when to use them.
Keep books and tools optional. Do not turn the sequence into a project list or a skill map.
This supersedes older plans and the November handoff.

## Starting a session

- At the start of each new interactive session in this repository, read
  `agents/handoff.md` first if present. Check `agents/CONTEXT.md` for current state.
- Automatically open the [Benchbook roadmap](http://127.0.0.1:4321/) once.
  Codex, Claude Code and Gemini CLI use project SessionStart hooks for this.
  If the hook already reported a result, do not run it again. In a client without
  hooks run `python3 scripts/open_roadmap.py` from the repo root. Honor disabled
  hooks, trust decisions and `BENCHBOOK_NO_OPEN=1`.
- Skip browser launch in CI, headless sessions, subagents and on resume or compaction.
  If it fails, keep working and give the user the local link and reason.

## Workspace

- [Benchbook](README.md) is an Astro site with Tailwind and shadcn/ui. Edit
  [the roadmap](site/src/lib/guide.ts) for course order and readiness checks, and
  [the library](site/src/lib/library.ts) for courses and books.
  Keep course IDs stable because browser progress uses them as keys.
- Keep interactive learning aids under `site/src/components/tools/`. Check the examples
  against this repo’s sources and verify results independently. Run `npm run check`
  and `npm test` from `site/` after website changes.
- Keep C/C++ exercises and FPGA labs in their own directories under `c-c++/` and `fpga/`.
  Each project owns its build and tests. Use an independent testbench before hardware runs.
- Verify AI-generated work with an independent example. Record operating conditions,
  revisions, failure cases and recovery steps. Distinguish simulation from bench measurements.
- [Context](agents/CONTEXT.md) and [decisions](agents/decisions.md) record the engineering history.

## STM32 reference

### Stack

- Nucleo-L476RG (STM32L476RG, on-board ST-LINK V2), on the bench
- NUCLEO-F411RE is the assembly instructor’s target. Planned for later.
- STM32CubeIDE for the assembly course
- STM32CubeCLT 1.22.0 (`/opt/st/stm32cubeclt_1.22.0/`): arm-none-eabi GCC 14.3, CMake + Ninja, `STM32_Programmer_CLI`, `ST-LINK_gdbserver`
- CMSIS headers only (no HAL sources) from `~/STM32Cube/Repository/`: `STM32Cube_FW_L4_V1.18.2/` and `STM32Cube_FW_F4_V1.28.3/`
- Kingst LA2016 logic analyzer, KingstVIS in `~/Apps/KingstVIS/`

### Run & test

Build, flash and debug the assembly course in CubeIDE. Never run CLI builds or cleans in
a lesson's Debug or Release directory. For automated checks, copy the sources, startup
and linker script to a temporary directory. Verify the initial SP and reset PC, link with
the target flags and exercise the expected result. Record if hardware testing is pending.

The course uses one CubeIDE project per lesson under
`stm32/arm-gnu-assembly-programming-from-ground-up/`. Each launch should match its project
and ELF. Stop at `__main` for assembly, `Reset_Handler` in lesson 2 and `main` in lesson 8.
When copying a project, check both build paths and remove stale launches from the copy.

These lessons use register-level peripheral setup without HAL or CubeMX. For future
standalone STM32 projects consult the `stm32-new-project` skill when available and document actual build
and test commands locally. Enable the FPU before executing floating-point instructions
in hard-float builds. End serial text lines with `\r\n`.

## Session handoff

- When the user ends a session with "let's continue tomorrow" (or similar), overwrite agents/handoff.md per its format: what was done, current state, plan for next session.
