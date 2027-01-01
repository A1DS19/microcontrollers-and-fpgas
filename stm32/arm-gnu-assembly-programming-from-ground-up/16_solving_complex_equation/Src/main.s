/*
	(A + 8B +7C -27) / 4
*/

.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb

.section .text
.global __main

VAL_A   .req    r0
VAL_B   .req    r1
VAL_C   .req    r2
TEMP    .req    r3
RESULTA .req    r4
RESULTB .req    r5
TOTAL   .req    r6

.thumb_func
__main:
		mov 	VAL_A, #25
		mov 	VAL_B, #19
		mov 	VAL_C, #99

		mov     TEMP, #8
        mla     RESULTA, TEMP, VAL_B, VAL_A     // 8*B + A = 177
        mov     TEMP, #7
        mul     RESULTB, TEMP, VAL_C            // 7*C = 693
        sub     RESULTB, RESULTB, #27           // 693 - 27 = 666

        add     TOTAL, RESULTA, RESULTB         // 843
        mov     TEMP, #4
        udiv    TOTAL, TOTAL, TEMP              // 843 / 4 = 210,

stop:
        b stop
        .align
        .end
