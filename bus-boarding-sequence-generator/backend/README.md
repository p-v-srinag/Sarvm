# Backend — Bus Boarding Sequence Generator

Run the backend API locally:

```bash
cd backend
npm install
npm run start
```

Available scripts:
- `npm run start` — run the server (node)
- `npm run dev` — run with `nodemon` (dev)
- `npm test` — run unit tests (Jest)
- `npm run run-sample` — run `scripts/run-sample.js` to process `samples/bookings.csv`

Endpoints
- POST `/api/boarding-sequence` — multipart/form-data upload (`file` field) accepting CSV with `Booking_ID,Seats`.
- POST `/api/boarding-sequence/generate` — JSON body `{ bookings: [{ bookingID, seats: [...] }, ...] }`.

Output format (JSON):
```json
{ "sequence": [ { "seq": 1, "bookingID": 120, "seats": ["A20","C2"] }, ... ] }
```

Notes
- The optimizer uses the numeric part of seat labels (e.g., `A20` -> 20) to determine distance from the front entry. Bookings are ordered by their farthest seat descending; ties break on `bookingID` ascending.
# Bus Boarding Sequence Generator

## Overview
The Bus Boarding Sequence Generator is a full-stack application built using the MERN (MongoDB, Express, React, Node.js) stack. This application allows users to input booking data and generates a boarding sequence based on seat proximity and booking IDs. The goal is to optimize the boarding process for bus passengers.

## Backend

### Setup Instructions
1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd bus-boarding-sequence-generator/backend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up the MongoDB database:**
   Ensure you have a MongoDB instance running. Update the connection string in `src/app.js` to point to your MongoDB database.

4. **Run the server:**
   ```
   npm start
   ```

### API Usage
- **Endpoint to generate boarding sequence:**
  - **URL:** `/api/boarding-sequence`
  - **Method:** POST
  - **Request Body:**
    ```json
    {
      "bookings": [
        {"Booking_ID": 804, "Seats": "A1"},
        {"Booking_ID": 621, "Seats": "C4,D4"},
        ...
      ]
    }
    ```
  - **Response:**
    - Returns the optimized boarding sequence based on the provided bookings.

## Frontend

### Setup Instructions
1. **Navigate to the frontend directory:**
   ```
   cd bus-boarding-sequence-generator/frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

### Usage
- The frontend allows users to input booking data and view the generated boarding sequence in a user-friendly format.

## Project Structure
- **backend/**
  - Contains all backend-related code, including API routes, controllers, models, and utility functions.
- **frontend/**
  - Contains all frontend-related code, including React components and pages.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.