import React, { useState } from 'react';
import axios from 'axios';
import BoardingSequence from '../components/BoardingSequence';

const Home = () => {
    const [bookingData, setBookingData] = useState('');
    const [boardingSequence, setBoardingSequence] = useState([]);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        setBookingData(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('/api/boarding', { bookings: bookingData });
            setBoardingSequence(response.data);
        } catch (err) {
            setError('Error generating boarding sequence. Please check your input.');
        }
    };

    return (
        <div>
            <h1>Bus Boarding Sequence Generator</h1>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={bookingData}
                    onChange={handleInputChange}
                    placeholder="Enter booking data (Booking_ID,Seats)"
                    rows="10"
                    cols="50"
                />
                <button type="submit">Generate Boarding Sequence</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {boardingSequence.length > 0 && <BoardingSequence sequence={boardingSequence} />}
        </div>
    );
};

export default Home;