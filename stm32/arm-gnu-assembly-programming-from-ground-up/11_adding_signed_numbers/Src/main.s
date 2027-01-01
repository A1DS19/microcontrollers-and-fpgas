.syntax unified
.cpu cortex-m4
.fpu softvfp
.thumb

.section .data
SIGNED_DATA: .byte +13, -10, +9, +14, -18, -9, +12, -19, +16

.section .text
.global __main

count   .req    r0
total   .req    r1
pointer .req    r2
next    .req    r3

.thumb_func
__main:
        mov count, #9
        mov total, #0
        ldr pointer, =SIGNED_DATA

adder:
        ldrsb   next, [pointer]
        add total, next

again:
        add     pointer, pointer, #1
        subs count, count, #1
        bne     adder

stop:
        b stop
        .align
        .end
