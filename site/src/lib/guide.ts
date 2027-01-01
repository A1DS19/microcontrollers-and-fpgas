import type { books, resources } from './library'

type Stage = {
  id: keyof typeof resources
  skill: string
  focus: string
  ready: string
  reading: [book: keyof typeof books, guidance: string][]
  extras: (keyof typeof resources)[]
}

export const sequence: Stage[] = [
  {
    id: 'arm',
    skill: 'Read a register',
    focus:
      'Resume your assembly course at GPIO. Follow a load, mask and store in the debugger on your L476.',
    ready:
      'You can predict which bits change after BIC and ORR. That makes the C equivalents easier to read.',
    reading: [
      [
        'bare',
        'After the GPIO lesson, compare the book’s C register writes with the load, mask and store instructions you stepped through.',
      ],
    ],
    extras: ['analyzer'],
  },
  {
    id: 'c',
    skill: 'Express register operations in C',
    focus:
      'Concentrate on unsigned types, pointers, volatile and masks. Skip syntax you can already explain.',
    ready:
      'You can change a two-bit field without disturbing its neighbors. Use that skill to write drivers.',
    reading: [
      [
        'bare',
        'Read the GPIO examples again. Point out where a pointer selects a register and a mask changes only the desired bits.',
      ],
    ],
    extras: ['patterns'],
  },
  {
    id: 'drivers',
    skill: 'Control a peripheral',
    focus:
      'Study clock enables, GPIO, UART and interrupts. Check the register names and clock tree against your board.',
    ready:
      'You can trace a byte from a peripheral to a C function and identify which parts need hardware. Now isolate those parts for testing.',
    reading: [
      [
        'making',
        'Read about hardware debugging before tackling UART. Decide where to probe if a byte never reaches the receiver.',
      ],
      [
        'cpp',
        'Once the C driver works, compare it with a C++ wrapper in the companion code. The examples use a different STM32.',
      ],
    ],
    extras: ['hal', 'l4', 'advanced', 'sensors', 'storage'],
  },
  {
    id: 'testing',
    skill: 'Test firmware without a board',
    focus: 'Learn module boundaries, test doubles and assertions with Unity and Ceedling.',
    ready:
      'You can test normal and error paths with a fake peripheral. Next, apply those checks to timing and counter wraparound.',
    reading: [
      [
        'tdd',
        'Start with test doubles. Use the course’s Unity examples to replace a hardware dependency and test an error path.',
      ],
      [
        'cmake',
        'Use the chapters on targets and testing when you want to run the same host tests from a clean build.',
      ],
    ],
    extras: ['ai', 'ci'],
  },
  {
    id: 'timers',
    skill: 'Control timing',
    focus:
      'Study timer clocks, prescalers, reload values and PWM. Leave CAN and low power for later.',
    ready:
      'You can calculate a sample interval and verify it on a trace. Now move periodic data without servicing every sample.',
    reading: [
      [
        'bare',
        'Follow the timer setup alongside the PWM lessons. Calculate the period before checking the waveform.',
      ],
    ],
    extras: ['scope'],
  },
  {
    id: 'dma',
    skill: 'Move data with DMA',
    focus: 'Follow transfer direction, buffer lifetime, circular mode and completion interrupts.',
    ready: 'You can tell when a buffer is safe to read. Next, pass ownership between tasks.',
    reading: [
      [
        'making',
        'Review interrupt handling before following a transfer from the DMA controller to the completion callback.',
      ],
      [
        'memory',
        'Use the ownership and lifetime discussion to reason about when software can reuse a buffer.',
      ],
    ],
    extras: [],
  },
  {
    id: 'rtos',
    skill: 'Schedule concurrent work',
    focus: 'Prioritize task states, scheduling, queues and interrupt-to-task handoff.',
    ready:
      'You can explain what runs next when two tasks are ready. Compare that CPU model with logic that operates concurrently on each clock edge.',
    reading: [
      [
        'freertos',
        'Read queue management after the task lessons. Predict which blocked task wakes when a queue receives data.',
      ],
      [
        'async',
        'After learning task scheduling, compare a FreeRTOS queue with asynchronous work in a PC application.',
      ],
    ],
    extras: ['rtosDebug'],
  },
  {
    id: 'logic',
    skill: 'Describe digital logic in Verilog',
    focus:
      'Start with combinational logic, registers, nonblocking assignments and simulation. No FPGA board is needed.',
    ready:
      'You can predict a register value on successive clock edges and read a waveform. Next, combine registers into a state machine.',
    reading: [
      [
        'merrick',
        'Read the digital logic and simulation material first if clocked registers are unfamiliar. Then compare your predictions with the course waveforms.',
      ],
    ],
    extras: ['hdlbits', 'verilog', 'vhdl', 'pikuma'],
  },
  {
    id: 'fpga101',
    skill: 'Separate control and data',
    focus:
      'Study the sequential logic and state machine sections. Sketch how the control signals select each operation.',
    ready:
      'You can identify states, transitions and output timing. Use them to follow a serial protocol.',
    reading: [
      [
        'harris',
        'Use sequential logic and state diagrams to trace the transition from one state to the next before watching the datapath examples.',
      ],
    ],
    extras: ['boards', 'tools', 'cpu'],
  },
  {
    id: 'serial',
    skill: 'Read and verify a serial interface',
    focus:
      'Start with Simple UART TX, RX and TB. Then study SPI clock polarity and sampling edges.',
    ready:
      'You can decode a frame from a waveform and explain its timing. Next, consider what the physical signal looks like at a pin.',
    reading: [
      [
        'chu',
        'Pair the UART lessons with the book’s peripheral interfaces. Compare the register behavior in SystemVerilog with the Verilog course.',
      ],
      [
        'performance',
        'If you decode captures on a PC, use the profiling material before optimizing the C++ decoder.',
      ],
    ],
    extras: ['protocols', 'cocotb', 'usb'],
  },
  {
    id: 'analog',
    skill: 'Understand the circuit behind a signal',
    focus:
      'Review the remaining material on inputs, bias, supply rails and decoupling. Use your prior electronics coursework to skip familiar topics.',
    ready:
      'You can explain a schematic’s power and signal paths. Next, represent that circuit in KiCad.',
    reading: [
      [
        'electronics',
        'Keep this open for input impedance, biasing and noise. Use it to explain one measurement from the electronics course.',
      ],
    ],
    extras: ['flight', 'pico'],
  },
  {
    id: 'kicad',
    skill: 'Move from schematic to layout',
    focus:
      'Resume at symbol and footprint checks, layout, electrical checks and fabrication outputs.',
    ready:
      'You can check a footprint against a drawing and inspect the generated copper and drill files. Now review the complete board.',
    reading: [
      [
        'proto',
        'Read about prototyping and assembly before choosing footprints. Check how each part will be placed and reached for testing.',
      ],
    ],
    extras: ['pcb'],
  },
  {
    id: 'layout',
    skill: 'Review a board for manufacture',
    focus:
      'Finish the advanced layout lessons on rules, placement and routing. Follow the return path for each fast signal.',
    ready:
      'You can justify the layout, explain each rule exception and describe how the assembled board will be tested.',
    reading: [
      [
        'proto',
        'Read about functional testing before the final layout review. Check that the test points are accessible on an assembled board.',
      ],
      [
        'electronics',
        'Return to grounding and noise when reviewing sensitive inputs near fast digital traces.',
      ],
    ],
    extras: ['speed', 'mixed'],
  },
]
