import axios from 'axios';

const BASE = 'http://localhost:5000/api/boarding-sequence';

export const generateBoardingSequenceJson = async (bookings) => {
    try {
        const response = await axios.post(`${BASE}/generate`, { bookings });
        return response.data;
    } catch (error) {
        console.error('Error generating boarding sequence (json):', error?.response || error);
        throw error;
    }
};

export const uploadBoardingCsv = async (formData) => {
    try {
        const response = await axios.post(BASE, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    } catch (error) {
        console.error('Error uploading CSV:', error?.response || error);
        throw error;
    }
};