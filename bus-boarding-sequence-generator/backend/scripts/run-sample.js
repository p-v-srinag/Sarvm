const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const optimizer = require('../src/utils/optimizer');

const filePath = path.join(__dirname, '..', 'samples', 'bookings.csv');

const bookings = [];
fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (row) => {
        if (!row.Booking_ID || !row.Seats) return;
        bookings.push({ bookingID: Number(row.Booking_ID), seats: row.Seats.split(',').map(s => s.trim()) });
    })
    .on('end', () => {
        const seq = optimizer(bookings);
        console.log(JSON.stringify({ sequence: seq }, null, 2));
    })
    .on('error', (err) => {
        console.error('Error reading sample CSV:', err.message);
    });
