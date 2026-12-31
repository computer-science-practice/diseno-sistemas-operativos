---
title: 'Tema 3. Entrar en el núcleo por dentro'
description: Resumen del tema 3 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '3. Entrar en el núcleo por dentro'
  order: 3
---

- **Vector**: índice en la IDT. 0 división, 6 instrucción, 13 protección, 14 fallo de página (dirección en `cr2`); desde 32, dispositivos.
- **`syscall`**: número en `rax`; argumentos en `rdi rsi rdx r10 r8 r9`; machaca `rcx` y `r11`.
- El núcleo usa su propia pila, de 16 KiB por tarea, y guarda los registros en `pt_regs`.
- El número de la llamada se comprueba **sin signo**.
- Errores: el núcleo devuelve **−número**; la biblioteca pone `errno` y devuelve −1.
- `copy_from_user` devuelve los bytes **sin copiar**: si no es 0, `-EFAULT`.
- Copiar una vez, comprobar la copia y usar la copia.
- Al salir se atienden el cambio de proceso y las señales.
- **Primera mitad**: corta y sin bloquearse. **Segunda**: el resto.
