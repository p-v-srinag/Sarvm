
import React, { useState } from 'react';
import { generateBoardingSequenceJson, uploadBoardingCsv } from '../utils/api';
import './BoardingSequence.css';

function BoardingSequence() {
    const [file, setFile] = useState(null);
    const [sequence, setSequence] = useState([]);
    const [error, setError] = useState('');
    const [jsonInput, setJsonInput] = useState('');
    const sampleBookings = [
        { bookingID: 101, seats: ['A1', 'B1'] },
        { bookingID: 120, seats: ['A20', 'C2'] },
        { bookingID: 130, seats: ['A20', 'B19'] },
        { bookingID: 110, seats: ['C5', 'D5'] }
    ];

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
        setSequence([]);
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a CSV file.');
            return;
        }
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await uploadBoardingCsv(formData);
            setSequence(res.sequence || []);
            setError('');
        } catch (err) {
            setError(err.response?.data?.error || 'Error uploading file.');
            setSequence([]);
        }
    };

    const handleJsonSubmit = async () => {
        setError('');
        setSequence([]);

        if (!jsonInput.trim()) {
            setError('Please provide JSON input.');
            return;
        }

        try {
            const parsed = JSON.parse(jsonInput);
            const bookings = Array.isArray(parsed) ? parsed : parsed.bookings;

            if (!Array.isArray(bookings)) {
                setError('JSON must be an array or object with a "bookings" array.');
                return;
            }

            const res = await generateBoardingSequenceJson(bookings);
            setSequence(res.sequence || []);
        } catch (err) {
            setError('Invalid JSON input. Please check the syntax.');
        }
    };


    return (
        <div className="bs-container">
            <div className="bs-layout">
                <div className="bs-controls-panel">
                    <div className="bs-header">
                        <h2 className="bs-title">Bus Boarding Sequence</h2>
                        <div className="bs-sub">Upload CSV or paste JSON — generates booking-wise boarding order.</div>
                    </div>
                    <div className="bs-controls">
                        <div className="bs-file-input">
                            <input type="file" accept=".csv" onChange={handleFileChange} />
                            <button className="bs-button" onClick={handleUpload}>Generate Sequence (CSV)</button>
                        </div>

                        <div style={{ flex: 1 }}>
                            <p>Or paste JSON bookings (array or {'{"bookings": [...]}'}):</p>
                            <textarea
                                className="bs-textarea"
                                value={jsonInput}
                                onChange={(e) => setJsonInput(e.target.value)}
                                rows={6}
                                cols={60}
                                placeholder='[ {"bookingID":101,"seats":["A1","B1"]}, ... ]'
                            />
                            <div style={{ marginTop: 8 }}>
                                <button className="bs-button" onClick={handleJsonSubmit}>Generate Sequence (JSON)</button>
                                <button
                                    className="bs-button bs-load-sample"
                                    onClick={() => {
                                        setJsonInput(JSON.stringify(sampleBookings, null, 2));
                                    }}
                                >
                                    Load sample
                                </button>

                            </div>
                        </div>
                    </div>
                    {error && <div className="bs-error">{error}</div>}
                    <div className="bs-meta">Upload a CSV or paste JSON to compute the boarding order. Use the sample file for a quick demo.</div>
                </div>

                <div className="bs-results-panel">
                    {sequence.length > 0 && (
                        <>
                            <div className="bs-results-header">
                                <div><strong>Sequence</strong> — {sequence.length} bookings</div>
                                <div className="bs-export">
                                    <button className="bs-button" onClick={() => exportJson(sequence)}>Export JSON</button>
                                    <button className="bs-button" onClick={() => exportCsv(sequence)}>Export CSV</button>
                                </div>
                            </div>
                            <table className="bs-table">
                                <thead>
                                    <tr>
                                        <th>Seq</th>
                                        <th>Booking ID</th>
                                        <th>Seats</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sequence.map(row => (
                                        <tr key={row.bookingID}>
                                            <td>{row.seq}</td>
                                            <td>{row.bookingID}</td>
                                            <td>{row.seats.join(', ')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    )}
                    {sequence.length > 0 && (
                        <div className="bs-seat-area">
                            <h3>Bus Layout (front entry at top)</h3>
                            <div className="bs-seat-grid">
                                {renderSeatGrid(sequence)}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BoardingSequence;

// Helpers
function parseSeatLabel(label) {
    if (!label || typeof label !== 'string') return null;
    const m = label.match(/^([A-Za-z]+)\s*(\d+)$/);
    if (!m) return null;
    return { col: m[1].toUpperCase(), row: parseInt(m[2], 10) };
}

function buildSeatMap(sequence) {
    // auto-detect columns from seat labels (A, B, C, D, etc.)
    const colsSet = new Set();
    const seatMap = {}; // seatLabel -> { bookingID, seq }
    const rowsSet = new Set();

    sequence.forEach((item) => {
        const seq = item.seq;
        const bookingID = item.bookingID;
        (item.seats || []).forEach((s) => {
            const parsed = parseSeatLabel(s);
            if (!parsed) return;
            rowsSet.add(parsed.row);
            seatMap[s] = { bookingID, seq, col: parsed.col, row: parsed.row };
            colsSet.add(parsed.col);
        });
    });

    const cols = Array.from(colsSet).sort();
    const rows = Array.from(rowsSet).sort((a, b) => a - b);
    return { cols, rows, seatMap };
}

function renderSeatGrid(sequence) {
    const { cols, rows, seatMap } = buildSeatMap(sequence);
    if (rows.length === 0) return <div>No seat layout available</div>;

    // front entry is at the top (highest row number is farthest), so render rows descending
    const sortedRowsDesc = rows.slice().sort((a, b) => b - a);

    return (
        <div className="bs-seat-grid">
            {sortedRowsDesc.map((r) => (
                <div key={r} className="bs-seat-row">
                    {cols.map((c) => {
                        // seat label is like A20
                        const label = `${c}${r}`;
                        const seat = seatMap[label];
                        return (
                            <div key={c} className={`bs-seat ${seat ? 'occupied' : ''}`}>
                                <div style={{ textAlign: 'center' }}>
                                    <div className="label">{label}</div>
                                    {seat ? (
                                        <div className="booking">{seat.bookingID}</div>
                                    ) : (
                                        <div style={{ fontSize: 12, color: '#999' }}>-</div>
                                    )}
                                </div>
                                {seat && (
                                    <div className="bs-badge">{seat.seq}</div>
                                )}
                            </div>
                        );
                    })}
                </div>
            ))}
            <div className="bs-legend">Entry (front) at top — higher row numbers are farther.</div>
        </div>
    );
}

// export sequence as JSON file
function exportJson(sequence) {
    const data = JSON.stringify({ sequence }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'boarding-sequence.json';
    a.click();
    URL.revokeObjectURL(url);
}

// export sequence as CSV
function exportCsv(sequence) {
    const lines = ['Seq,Booking_ID,Seats'];
    sequence.forEach((r) => {
        lines.push(`${r.seq},${r.bookingID},"${r.seats.join('|')}"`);
    });
    const data = lines.join('\n');
    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'boarding-sequence.csv';
    a.click();
    URL.revokeObjectURL(url);
}