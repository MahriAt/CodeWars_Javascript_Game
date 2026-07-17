export const LEVEL = {
    1: {
        path: [
            { col: 0, row: 2 },
            { col: 6, row: 2 },
            { col: 6, row: 9 },
            { col: 20, row: 9 },
            { col: 20, row: 3 },
            { col: 31, row: 3 },
        ],
        waves: [
            { count: 5, interval: 1 },
            { count: 6, interval: 0.8 },
            { count: 5,  interval: 2 },
        ],
    },

    2: {
        path: [
            { col: 0, row: 15 },
            { col: 4, row: 15 },
            { col: 4, row: 7 },
            { col: 8, row: 7 },
            { col: 8, row: 16 },
            { col: 14, row: 16 },
            { col: 14, row: 1 },
            { col: 23, row: 1 },
            { col: 23, row: 8 },
            { col: 31, row: 8 },
        ],
        waves: [
            { count: 10, interval: 0.9 },
            { count: 20, interval: 0.7 },
            { count: 8,  interval: 1.5 },
        ],
    },
    3: {
        path: [
            { col: 0, row: 5 },
            { col: 9, row: 5 },
            { col: 9, row: 1 },
            { col: 15, row: 1 },
            { col: 15, row: 16 },
            { col: 23, row: 16 },
            { col: 23, row: 10 },
            { col: 31, row: 10 },
        ],
        waves: [
            { count: 15, interval: 0.9 },
            { count: 20, interval: 0.7 },
            { count: 8,  interval: 1.5 },
        ],

    },
    4: {
        path: [
            { col: 0, row: 13 },
            { col: 26, row: 13 },
            { col: 26, row: 7 },
            { col: 9, row: 7 },
            { col: 9, row: 2 },
            { col: 31, row: 2 },
        ],
        waves: [
            { count: 20, interval: 0.9 },
            { count: 20, interval: 0.7 },
            { count: 8,  interval: 1.5 },
        ],
    },
}
