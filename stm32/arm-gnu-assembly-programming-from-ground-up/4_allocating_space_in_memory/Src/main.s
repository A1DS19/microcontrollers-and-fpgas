
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main


.thumb_func
__main:
	ldr r0, =A		// Point r0 to memory location A
	mov r1, #5
	str r1, [r0] 	// Store content of r1 into address pointed to r0

	ldr r0, =D
	mov r1, #4
	str r1, [r0]

	ldr r0, =C
	mov r1, #200
	str r1, [r0]

stop:
	b stop

.section .data
A:	.space 4 	// Allocate 4 bytes of memory filled with 0
D: 	.space 4
C: 	.space 4


.align
.end
