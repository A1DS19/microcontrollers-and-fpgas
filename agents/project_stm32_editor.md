---
name: STM32 editor and standalone project setup
description: Where the L476 course gets ARM headers and how to check new STM32 projects
type: project
---

The assembly course uses a local [clangd configuration](../stm32/arm-gnu-assembly-programming-from-ground-up/.clangd)
for NUCLEO-L476RG C and C++ buffers. Its CubeIDE lessons lack a compilation database.
This keeps native Linux work and other boards independent. Assembly uses the existing
.asm-lsp.toml. CubeIDE still needs its own include paths and device define when adding CMSIS code.

The config matches CubeCLT 1.22.0, GCC 14.3.1 hard-float and STM32Cube_FW_L4_V1.18.2.
After moving or upgrading, check the absolute paths and multilib headers with
`arm-none-eabi-g++ -mcpu=cortex-m4 -mthumb -mfpu=fpv4-sp-d16 -mfloat-abi=hard --specs=nano.specs -E -v -x c++ /dev/null`.
Reopen the file. With stm32l4xx.h included, check completion for GPIOA->BSRR and
follow stdio.h to the ARM sysroot. Linux files should still resolve /usr/include/stdio.h.

For new standalone projects, Codex loads `~/.agents/skills/stm32-new-project`.
Its CMake template exports build/Debug/compile_commands.json and uses the actual
target settings. Keep the course's L476-specific flags out of other projects.
Verified with LazyVim, a temporary bare CMSIS build and a host GPIO test.
No hardware was programmed or measured.
