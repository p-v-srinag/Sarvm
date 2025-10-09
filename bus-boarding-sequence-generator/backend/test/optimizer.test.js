const optimizer = require('../src/utils/optimizer');

describe('optimizer', () => {
    test('orders by max seat number desc and bookingID asc on tie', () => {
        const bookings = [
            { bookingID: 101, seats: ['A1', 'B1'] },
            { bookingID: 120, seats: ['A20', 'C2'] },
            { bookingID: 110, seats: ['C5'] }
        ];

        const seq = optimizer(bookings);
        expect(seq[0].bookingID).toBe(120);
        expect(seq[1].bookingID).toBe(110);
        expect(seq[2].bookingID).toBe(101);
    });

    test('tie uses bookingID ascending', () => {
        const bookings = [
            { bookingID: 200, seats: ['A10'] },
            { bookingID: 150, seats: ['B10'] }
        ];
        const seq = optimizer(bookings);
        expect(seq[0].bookingID).toBe(150);
        expect(seq[1].bookingID).toBe(200);
    });

    test('handles malformed seat labels gracefully', () => {
        const bookings = [
            { bookingID: 1, seats: ['AX', 'B2'] },
            { bookingID: 2, seats: ['C3'] }
        ];
        const seq = optimizer(bookings);
        // bookingID 2 has max 3, bookingID1 has max 2 since AX -> 0
        expect(seq[0].bookingID).toBe(2);
    });

    test('returns empty array for non-array input', () => {
        expect(optimizer(null)).toEqual([]);
    });
});
