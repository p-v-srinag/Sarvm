const express = require('express');
const cors = require('cors');
const multer = require('multer');
const boardingRouter = require('./routes/boardingRoutes');
const optimizer = require('./utils/optimizer');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// CSV upload route (existing)
app.post('/api/boarding-sequence', upload.single('file'), boardingRouter);

// JSON body route: accept { bookings: [...] } where each booking is { bookingID, seats }
app.post('/api/boarding-sequence/generate', (req, res) => {
    try {
        const { bookings } = req.body;
        if (!Array.isArray(bookings) || bookings.length === 0) {
            return res.status(400).json({ error: 'bookings must be a non-empty array' });
        }

        // Normalize bookings: accept bookingID / Booking_ID and seats array or comma-separated string
        const normalized = bookings.map((b) => {
            const bookingID = b.bookingID || b.Booking_ID || b.bookingId;
            let seats = b.seats || b.Seats || b.Seat || [];
            if (typeof seats === 'string') {
                seats = seats.split(',').map((s) => s.trim()).filter(Boolean);
            }
            return { bookingID: Number(bookingID), seats };
        });

        const sequence = optimizer(normalized);
        res.json({ sequence });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));