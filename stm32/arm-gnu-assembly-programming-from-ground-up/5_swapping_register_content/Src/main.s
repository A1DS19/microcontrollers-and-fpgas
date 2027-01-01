
.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb
.section .text
.global __main


.thumb_func
__main:
	ldr r0,=0xBABEFACE
	ldr r1,=0XDEADBEEF

	eor r0,r0,r1
	eor r1,r0,r1
	eor r0,r0,r1

stop:
	b stop
	.align
	.end
