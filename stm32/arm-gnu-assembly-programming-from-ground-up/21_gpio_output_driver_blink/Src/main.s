
/*
	Enable

	User 	LD2: the green LED is a user LED connected to ARDUINO® signal D13 corresponding to STM32 I/O PA5.
	PA5: 	GPIO PORT A | AHB2, core at 4 MHz (MSI after reset, nothing changes it); 80 MHz is only the max
	AHB2:	0x4800 0000 - 0x4800 03FF 1 KB GPIOA
	RCC AHB2: Its on AHB1 at 0x4002 1000 to enable it on AHB2 offset it by 0x4C so

	RCC_AHB2ENR:
		Bit 0 GPIOAEN: IO port A clock enable
			Set and cleared by software.
			0: IO port A clock disabled
			1: IO port A clock enabled


┌──────────────────────────────────────┬──────────────────────────┐
│                 Fact                 │          Source          │
├──────────────────────────────────────┼──────────────────────────┤
│ RCC base 0x4002 1000, GPIOA base     │ DS Table 19, p.104 (also │
│ 0x4800 0000                          │  RM §2.2.2, p.77)        │
├──────────────────────────────────────┼──────────────────────────┤
│ RCC_AHB2ENR at offset 0x4C, bit 0 =  │ RM §6.4.17, p.252        │
│ GPIOAEN                              │                          │
├──────────────────────────────────────┼──────────────────────────┤
│ GPIOx_MODER at offset 0x00, reset    │ RM §8.5.1, p.306         │
│ value 0xABFF FFFF, 11 = analog       │                          │
├──────────────────────────────────────┼──────────────────────────┤
│ GPIOx_ODR at offset 0x14             │ RM §8.5.6                │
├──────────────────────────────────────┼──────────────────────────┤
│ GPIOx_BSRR at offset 0x18            │ RM §8.5.7                │
├──────────────────────────────────────┼──────────────────────────┤
│ Core starts on MSI at 4 MHz, 80 MHz  │ RM §6.2, p.217           │
│ is the max                           │                          │
└──────────────────────────────────────┴──────────────────────────┘


The recipe, every time

1. Find the register in RM0351 by searching its name, e.g. GPIOx_MODER.
2. Find your field's bits in the bit diagram: MODE5 is bits 11:10.
3. Find the value you want in the table under it: 01 means output.
4. Write the four lines:

asm
ldr r0, =GPIOA_MODER
ldr r1, [r0]            @ read
bic r1, #(3<<10)        @ clear bits 11:10   → 00
orr r1, #(1<<10)        @ set the value 01   → output
str r1, [r0]            @ write back

*/

.equ RCC_BASE,    0x40021000
.equ RCC_RCC_AHB2ENR_ADDR_OFFSET, 0x4C
.equ RCC_AHB2ENR, RCC_BASE +  RCC_RCC_AHB2ENR_ADDR_OFFSET     @ assembler computes 0x4002104C


.equ GPIOA_BASE, 0x48000000

.equ GPIOA_EN, (1<<0) // shift 1 to position 0
.equ GPIOA_MODER_OFFSET, 0x00
.equ GPIOA_MODER, GPIOA_BASE + GPIOA_MODER_OFFSET

.equ GPIOA_BSRR_OFFSET, 0x18
.equ GPIOA_BSRR, GPIOA_BASE + GPIOA_BSRR_OFFSET

.equ MODER5_MASK, (3<<10)   @ both bits of the MODE5 field
.equ MODER5_OUT,  (1<<10)   @ 01 = general purpose output

.equ LED_ON,  (1 << 5)   // BSRR bit 5 sets PA5
.equ LED_OFF, (1 << 21)  // BSRR bit 21 resets PA5
.equ ONESEC,  1333333 // ~1 s: 4 MHz / ~3 cycles per delay loop (instructor's 5333333 is for 16 MHz)


.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb

.section .text
.global __main

.thumb_func
__main:
	// enable clock access to gpioa
	// point addr of RCC_AHB2ENR into r0
	ldr r0, =RCC_AHB2ENR
	// load value at addr found in r0 into r1
	ldr r1, [r0]
	// bitwise or on r1
	orr r1, #GPIOA_EN
	// store content on r1 at addr found in r0
	str r1, [r0]

	// set PA5 as output
	ldr r0, =GPIOA_MODER
	ldr r1, [r0]
	bic r1, #MODER5_MASK
	orr r1, #MODER5_OUT
	str r1, [r0]

	// r2 = BSRR address for the whole blink loop
	ldr r2, =GPIOA_BSRR

blink:
	mov r1, #LED_ON
	str r1, [r2]
	ldr r3, =ONESEC
	bl delay

	mov r1, #LED_OFF
	str r1, [r2]
	ldr r3, =ONESEC
	bl delay

	b blink

delay:
	subs r3,r3,#1
	// repeat while the counter is nonzero (Z = 0)
	bne delay
	bx lr

	.align
	.end
