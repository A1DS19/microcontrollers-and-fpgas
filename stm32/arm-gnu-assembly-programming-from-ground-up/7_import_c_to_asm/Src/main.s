
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main
.global num
.global adder


.thumb_func
__main:
	ldr r1, =num // r1 points to addr of num
	mov r0, #100
	str r0, [r1] // store the content of r0 into r1 which is num
	bl adder	 // branch to the address of the function adder that will run it


stop:
	b stop
	.align
	.end
