const fs = require('fs');
const csv = require('csv-parser');
const optimizer = require('../utils/optimizer');

module.exports = async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'CSV file is required.' });

    const bookings = [];
    const seenBookingIDs = new Set();
    let rowNumber = 0;
    let parseError = null;

    const cleanup = (path) => {
        try { if (fs.existsSync(path)) fs.unlinkSync(path); } catch (e) { /* ignore */ }
    };

    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (row) => {
            rowNumber += 1;
            try {
                const rawId = row.Booking_ID || row.bookingID || row.bookingId;
                const rawSeats = row.Seats || row.seats;
                if (!rawId) return; // skip invalid row
                if (!rawSeats) return; // skip invalid row

                const bookingID = Number(rawId);
                if (Number.isNaN(bookingID)) return; // skip invalid id

                if (seenBookingIDs.has(bookingID)) {
                    // duplicate booking ID — mark parse error but keep going
                    parseError = parseError || `Duplicate Booking_ID ${bookingID} found (row ${rowNumber})`;
                    return;
                }

                seenBookingIDs.add(bookingID);
                const seats = String(rawSeats).split(',').map(s => s.trim()).filter(Boolean);
                if (seats.length === 0) return;

                bookings.push({ bookingID, seats });
            } catch (e) {
                parseError = parseError || `Error parsing row ${rowNumber}`;
            }
        })
        .on('end', () => {
            cleanup(req.file.path);
            if (bookings.length === 0) {
                return res.status(400).json({ error: parseError || 'No valid bookings found in CSV.' });
            }
            const sequence = optimizer(bookings);
            const resp = { sequence };
            if (parseError) resp.warning = parseError;
            res.json(resp);
        })
        .on('error', (err) => {
            cleanup(req.file.path);
            res.status(500).json({ error: 'Error parsing CSV.' });
        });
};