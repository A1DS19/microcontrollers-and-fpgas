
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main

.thumb_func
__main:
	mov	r0, #0x11
	lsl	r1, r0, #1	// shift 1 bit left = 17 x 2 = 34
	lsl r2, r1, #1	// shift 1 bit left = 34 x 2 = 68

stop:
	b stop
	.align
	.end
