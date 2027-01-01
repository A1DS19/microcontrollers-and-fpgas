# Workspace context

The owner wants one ordered course sequence. Start with the next course and explain
the skill required to move on. Use [Benchbook](../README.md) for courses, books and tools.
The latest [decision](decisions.md) supersedes the November learning plans and handoff.
Lesson fixes and launch cleanup were committed in `d2dde9d`.

## Engineering context

- [STM32 lessons](../stm32/arm-gnu-assembly-programming-from-ground-up/) use CubeIDE,
  one project per lesson. The Nucleo-L476RG is on the bench. The instructor uses an F411RE.
  Lesson 21 is GPIO blink. The next course lesson is 22 if needed.
- CubeCLT is ST's command-line toolset. Use scratch copies for CLI checks of CubeIDE lessons.
  Keep generated Debug and Release folders under IDE control.
- The Kingst LA2016 logic analyzer provides independent digital traces. Save measured results
  with the firmware revision, configuration and known input.
- [C and C++](../c-c++/README.md) cover firmware logic, host tests and PC tools. Unity is a C
  test framework. Ceedling runs those tests on the host. Renode is an emulator used by the
  C++ book's examples.
- [FPGA](../fpga/README.md) covers simulation, implementation and comparison with an MCU.
  cocotb drives and checks hardware simulations using Python.
- Keep individual builds in their respective workspaces. Put combined hardware and
  software projects together with their integration tests.
