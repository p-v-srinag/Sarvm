// Assume seat label: A1 is closest, higher numbers are farther.
// We'll use the minimum seat number in each booking as the "distance".

/**
 * Extract numeric part of a seat label. A20 -> 20. Returns 0 if no numeric part.
 */
function seatDistance(seat) {
    if (!seat || typeof seat !== 'string') return 0;
    const match = seat.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
}

/**
 * bookings: Array<{ bookingID: number, seats: string[] }>
 * returns: Array<{ seq, bookingID, seats }>
 */
module.exports = function (bookings) {
    if (!Array.isArray(bookings)) return [];

    // Normalize input and defensively handle missing seats
    const bookingWithDistance = bookings.map((b) => {
        const bookingID = Number(b.bookingID || b.bookingId || b.Booking_ID || 0);
        const seats = Array.isArray(b.seats)
            ? b.seats
            : (typeof b.seats === 'string' ? b.seats.split(',').map(s => s.trim()).filter(Boolean) : []);
        const distances = seats.length ? seats.map(seatDistance) : [0];
        const maxDistance = Math.max(...distances);
        return { bookingID, seats, maxDistance };
    });

    // Sort by maxDistance DESC (farthest first), then bookingID ASC
    bookingWithDistance.sort((a, b) => {
        if (b.maxDistance !== a.maxDistance) return b.maxDistance - a.maxDistance;
        return a.bookingID - b.bookingID;
    });

    // Map to UI-friendly sequence
    return bookingWithDistance.map((b, idx) => ({ seq: idx + 1, bookingID: b.bookingID, seats: b.seats }));
};