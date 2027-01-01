
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main


val1 .req r1 /* Give alias to r1 : val1 */
val2 .req r2
sum  .req r3

.thumb_func
__main:
	mov val1, #60
	mov val2, #40
	add sum, val1,val2

stop:
	b stop
	.align
	.end
