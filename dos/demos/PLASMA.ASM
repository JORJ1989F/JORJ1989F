; PLASMA.COM - a real DOS program for JORJ-DOS 4K, to show the machine underneath is real.
; Produced by Jack Orville Rose Jr.  Build: nasm -f bin plasma.asm -o PLASMA.COM
        org 100h
        cpu 386
        mov ax, 13h             ; 320 x 200, 256 colors
        int 10h
        push cs
        pop ds
; palette: deep teal, sand, ember, back to teal
        mov dx, 3C8h
        xor al, al
        out dx, al
        inc dx
        xor cx, cx
pal:    mov bl, cl
        call wave               ; red
        shr al, 2
        out dx, al
        mov bl, cl
        add bl, 24
        call wave               ; green, a little behind
        shr al, 3
        add al, 8
        out dx, al
        mov bl, cl
        add bl, 128
        call wave               ; blue, opposite red
        shr al, 3
        add al, 10
        out dx, al
        inc cl
        jnz pal
; a 256 step sine table, worked out by the maths chip
        finit
        mov di, sine
        xor cx, cx
st:     mov [num], cx
        fild word [num]
        fldpi
        fmulp st1, st0
        fidiv word [k128]
        fsin
        fimul word [k63]
        fiadd word [k63]
        fistp word [num]
        mov al, [num]
        mov [di], al
        inc di
        inc cx
        cmp cx, 256
        jb st
; draw into spare memory, then copy during the blank between pictures
        mov ax, cs
        add ax, 1000h
        mov es, ax
frame:  xor di, di
        xor dx, dx              ; dx = y
row:    mov bx, dx
        add bl, dl
        add bl, [t]
        xor bh, bh
        mov al, [sine + bx]
        mov [rowv], al
        mov bx, dx
        sub bl, [t]
        sub bl, [t]
        xor bh, bh
        mov al, [sine + bx]
        shr al, 1
        mov [warp], al
        xor cx, cx              ; cx = x
col:    mov bl, cl
        add bl, [warp]
        add bl, [t]
        xor bh, bh
        mov al, [sine + bx]
        add al, [rowv]
        mov bx, cx
        add bx, dx
        shr bx, 1
        sub bl, [t]
        xor bh, bh
        add al, [sine + bx]
        add al, [t]
        stosb
        inc cx
        cmp cx, 320
        jb col
        inc dx
        cmp dx, 200
        jb row
        mov dx, 3DAh
w1:     in al, dx
        test al, 8
        jnz w1
w2:     in al, dx
        test al, 8
        jz w2
        push ds
        push es
        push es
        pop ds
        mov ax, 0A000h
        mov es, ax
        xor si, si
        xor di, di
        mov cx, 16000
        rep movsd
        pop es
        pop ds
        inc byte [t]
        mov ah, 1
        int 16h
        jz frame
        xor ah, ah
        int 16h
        mov ax, 3
        int 10h
        mov dx, msg
        mov ah, 9
        int 21h
        mov ax, 4C00h
        int 21h
wave:   mov al, bl              ; triangle wave, 0..255..0
        test al, 128
        jz up
        not al
up:     shl al, 1
        ret
k128    dw 128
k63     dw 63
num     dw 0
t       db 0
rowv    db 0
warp    db 0
msg     db 'That was 386 machine code, not JavaScript.', 13, 10, '$'
sine:
