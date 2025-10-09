class BoardingController {
    generateBoardingSequence(bookingData) {
        // Validate input
        if (!Array.isArray(bookingData) || bookingData.length === 0) {
            throw new Error("Invalid booking data. Please provide an array of bookings.");
        }

        // Process booking data
        const processedData = bookingData.map(booking => {
            const seats = booking.Seats.split(',').map(seat => seat.trim());
            return { bookingId: booking.Booking_ID, seats: seats };
        });

        // Sort by booking ID and seat proximity
        const boardingSequence = this.optimizeBoarding(processedData);

        return boardingSequence;
    }

    optimizeBoarding(processedData) {
        // Implement logic to optimize boarding based on seat proximity and booking ID
        // This is a placeholder for the actual optimization logic
        return processedData.sort((a, b) => a.bookingId - b.bookingId);
    }
}

module.exports = new BoardingController();