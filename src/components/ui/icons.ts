export const icons = {
    reset: [
        'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8',
        'M3 3v5h5'
    ],

    plus: [
        'M12 5v14',
        'M5 12h14'
    ],

    minus: [
        'M5 12h14'
    ],

    close: [
        'M18 6 6 18',
        'm6 6 12 12'
    ],

    check: [
        'm5 12 4 4L19 6'
    ],

    printer: [
        'M6 9V2h12v7',
        'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2',
        'M6 14h12v8H6z',
        'M18 12h.01'
    ],

    trash: [
        'M3 6h18',
        'M19 6v14H5V6',
        'M9 6V3h6v3',
        'M10 10v6',
        'M14 10v6'
    ],

    copy: [
        'M8 8h12v12H8z',
        'M16 4H4v12'
    ],

    undo: [
        'M9 14 4 9l5-5',
        'M4 9h10a6 6 0 0 1 0 12h-2'
    ],

    redo: [
        'm15 14 5-5-5-5',
        'M20 9H10a6 6 0 0 0 0 12h2'
    ],

    grid: [
        'M3 3h18v18H3z',
        'M9 3v18',
        'M15 3v18',
        'M3 9h18',
        'M3 15h18'
    ],

    text: [
        'M4 5h16',
        'M12 5v14',
        'M8 19h8',
        'M4 5v3',
        'M20 5v3'
    ],

    barcode: [
        'M3 4v16',
        'M7 4v16',
        'M10 4v16',
        'M14 4v16',
        'M17 4v16',
        'M21 4v16'
    ],

    rectangle: [
        'M3 5h18v14H3z'
    ],

    circle: [
        'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20'
    ],

    line: [
        'M5 19 19 5'
    ],

    lock: [
        'M5 10h14v11H5z',
        'M8 10V6a4 4 0 0 1 8 0v4',
        'M12 14v3'
    ],

    unlock: [
        'M5 10h14v11H5z',
        'M8 10V6a4 4 0 0 1 8 0',
        'M12 14v3'
    ],

    eye: [
        'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7',
        'M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6'
    ],

    settings: [
        'M4 6h16',
        'M4 12h16',
        'M4 18h16',
        'M8 3v6',
        'M16 9v6',
        'M10 15v6'
    ],

    chevronDown: [
        'm6 9 6 6 6-6'
    ],

    chevronRight: [
        'm9 6 6 6-6 6'
    ],

    warning: [
        'M12 3 2 21h20L12 3z',
        'M12 9v5',
        'M12 17h.01'
    ],

    info: [
        'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20',
        'M12 11v6',
        'M12 7h.01'
    ],

    upload: [
        'M12 16V3',
        'm7 8 5-5 5 5',
        'M4 16v5h16v-5'
    ],

    qr: [
        'M3 3h7v7H3z',
        'M14 3h7v7h-7z',
        'M3 14h7v7H3z',
        'M6 6h1v1H6z',
        'M17 6h1v1h-1z',
        'M6 17h1v1H6z',
        'M14 14h3v3h-3z',
        'M21 14v3h-2',
        'M14 21h3v-2',
        'M21 21h-1'
    ],

    datamatrix: [
        'M3 3v18h18',
        'M3 3h3',
        'M9 3h3',
        'M15 3h3',
        'M21 3v3',
        'M21 9v3',
        'M21 15v3',
        'M7 7h3v3H7z',
        'M14 7h3v3h-3z',
        'M7 14h3v3H7z',
        'M14 14h3v3h-3z'
    ],

    image: [
        'M3 3h18v18H3z',
        'M8 7a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
        'm21 15-5-5L5 21'
    ],

    symbol: [
        'M12 2 15 9l7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'
    ],
} as const

export type IconName = keyof typeof icons