---
title: 'Tema 4. El arranque'
description: Resumen del tema 4 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '4. El arranque'
  order: 4
---

- **BIOS** lee el primer sector (446 bytes de código); **UEFI**, un archivo `.efi` de una partición FAT.
- **Arranque seguro**: cada eslabón comprueba la firma del siguiente.
- El cargador deja en la memoria el **núcleo**, el **initramfs** y los **parámetros**.
- Las interrupciones se encienden cuando ya hay quien las atienda. Al principio trabaja un solo procesador.
- Tareas: **0** la libre, **1** `init`, **2** `kthreadd`.
- **initramfs**: lleva los drivers que hacen falta para montar la raíz.
- Pánico: sin raíz, sin `init` o si acaba el proceso 1.
- `After=` es orden; `Requires=`, necesidad.
- Tiempo de arranque: el **camino más largo**.
