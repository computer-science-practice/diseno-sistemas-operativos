// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'diseno-sistemas-operativos',
	parts: [
		{ label: { es: 'El núcleo', en: 'The kernel' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Procesos', en: 'Processes' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'Memoria', en: 'Memory' }, topics: [10, 11, 12, 13] },
		{ label: { es: 'Entrada y salida', en: 'Input and output' }, topics: [14, 15, 16] },
		{ label: { es: 'Archivos', en: 'Files' }, topics: [17, 18, 19, 20] },
		{ label: { es: 'Concurrencia', en: 'Concurrency' }, topics: [21, 22, 23] },
	],
	system: true,
	name: { es: 'Diseño de Sistemas Operativos', en: 'Operating System Design' },
	starlight: {
		customCss: [
			'./src/styles/diseno-sistemas-operativos.css',
		],
	},
	description: {
		es: 'Cómo está hecho un sistema operativo por dentro, con Linux como ejemplo: el núcleo, el arranque, la planificación, la memoria, los controladores, los sistemas de archivos y la sincronización.',
		en: 'How an operating system is built inside, with Linux as the example: the kernel, booting, scheduling, memory, drivers, file systems and synchronisation.',
	},
});
