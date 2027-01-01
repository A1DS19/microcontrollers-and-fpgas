.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.globl number_function


.thumb_func
number_function:
	mov r0, #121 // this function returns because r0 is the return register
	bx lr 		 // means after this function is done return to function that called this and continue

	.align
	.end
