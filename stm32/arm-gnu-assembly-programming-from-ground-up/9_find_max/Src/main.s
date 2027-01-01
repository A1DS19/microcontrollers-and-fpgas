
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main

my_data: 	.word	 69,87,43,23,12

count	.req 	r0
max 	.req 	r1
pointer	.req	r2
next	.req	r3

.thumb_func
__main:
	mov 	count, #5
	mov 	max, #0
	ldr 	pointer, =my_data 	// load mem addr of my_data into r2

again:
	ldr 	next, [pointer]		// load value of mem addr found in r2 into r3
	cmp 	max, next			// compare max to r3 and update conditional flags
	bhs		ctnu				// branch to ctnu if max is equal or greater than r3
	mov 	max, next			// r3 is bigger, so it becomes the new max

ctnu:
	add 	pointer, pointer, #4 	// add 4 bytes to pointer
	subs	count, count, #1		// substract 1 from count, store the result into count and update conditional flags
	bne		again


stop:
	b stop
	.align
	.end
