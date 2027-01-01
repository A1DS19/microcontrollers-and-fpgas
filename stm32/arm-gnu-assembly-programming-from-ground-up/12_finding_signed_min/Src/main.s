/*
┌──────────────────────────┬──────────┬────────┐
│ Is min_number…than next? │ Unsigned │ Signed │
├──────────────────────────┼──────────┼────────┤
│ greater                  │ bhi      │ bgt    │
├──────────────────────────┼──────────┼────────┤
│ greater or equal         │ bhs      │ bge    │
├──────────────────────────┼──────────┼────────┤
│ less                     │ blo      │ blt    │
├──────────────────────────┼──────────┼────────┤
│ less or equal            │ bls      │ ble    │
└──────────────────────────┴──────────┴────────┘
*/

.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb

.section .data
SIGNED_DATA: .byte +13, -10, +9, +14, -18, -9, +12, -19, +16

.section .text
.global __main

count   	.req    r0
min_number  .req    r1
pointer 	.req    r2
next    	.req    r3

.thumb_func
__main:
	mov count, #9
	mov min_number, #127  // Largest signed byte, so positive-only data works too
	ldr pointer, =SIGNED_DATA

again:
	ldrsb next, [pointer]
	cmp min_number, next
	ble skip
	mov min_number, next

skip:
	add pointer, #1
	sub count, #1
	cmp count, #0
	bne again

stop:
        b stop
        .align
        .end
