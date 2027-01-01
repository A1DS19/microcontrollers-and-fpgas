
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.globl __main
.globl Reset_Handler

// On reset the core reads the initial stack pointer and PC from flash.
.section .isr_vector,"a",%progbits
.word _estack
.word Reset_Handler

.section .text
.thumb_func
Reset_Handler:
	mov r1, #100
	mov r2, #200

.thumb_func
__main:
	mov r5, #45
	mov r3, #43
	add r6, r5,r3 /* Store result from r5, r3 in r6 */


stop:
	b stop
	.align
	.end
