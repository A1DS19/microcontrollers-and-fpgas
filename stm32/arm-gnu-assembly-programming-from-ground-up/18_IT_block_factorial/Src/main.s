/*

*/

.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb

.section .text
.global __main

.thumb_func
__main:
	mov		r6, #4
	mov 	r7, #1

loop:

	cmp 	r6, #0

	ittt	GT			// if r6 is greater than 0 then execute the next 3 instructions
	mulgt	r7, r6,r7	// multiply if r6 is greater than 0
	subgt	r6, r6,#1	// substract 1 from r6 if r6 is greater than 0
	bgt		loop		// loop if r6 is greater than 0

stop:
        b stop
        .align
        .end
