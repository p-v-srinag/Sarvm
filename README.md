# Bus Boarding Sequence Generator

Small app that generates a booking-wise boarding sequence for bus passengers (single front entry). Backend exposes CSV upload and JSON endpoints; frontend provides a simple UI and visual seat map.

Quick start (two terminals):

- Start backend
```bash
cd backend
npm install
npm run start
```

- Start frontend
```bash
cd frontend
npm install
npm start
```

API endpoints
- POST /api/boarding-sequence (multipart/form-data, field `file`) — accepts CSV with columns `Booking_ID,Seats` and returns `{ sequence: [...] }`.
- POST /api/boarding-sequence/generate (application/json) — accepts `{ bookings: [{ bookingID, seats: [...] }, ...] }` and returns `{ sequence: [...] }`.

Quick curl (JSON):
```bash
curl -sS -X POST http://localhost:5000/api/boarding-sequence/generate \
  -H "Content-Type: application/json" \
  -d '{"bookings":[{"bookingID":101,"seats":["A1","B1"]},{"bookingID":120,"seats":["A20","C2"]}] }' | jq
```

Sample CSV runner
```bash
# from repo root
node scripts/run-sample.js
```

If you want, I can add more detailed docs (API contract, examples, screenshots).
# Bus Boarding Sequence Generator

This project is a Bus Boarding Sequence Generator built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to input booking data and generates an optimized boarding sequence based on seat proximity and booking IDs.

## Project Structure

```
bus-boarding-sequence-generator
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   │   └── boardingController.js
│   │   ├── models
│   │   │   └── booking.js
│   │   ├── routes
│   │   │   └── boardingRoutes.js
│   │   └── utils
│   │       └── optimizer.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── App.js
│   │   ├── components
│   │   │   └── BoardingSequence.js
│   │   ├── pages
│   │   │   └── Home.js
│   │   ├── utils
│   │   │   └── api.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. The backend will be running on `http://localhost:5000`.

## Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the React application:
   ```
   npm start
   ```

4. The frontend will be running on `http://localhost:3000`.

## Functionality

- Users can input booking data, including booking IDs and seat labels.
- The application processes the input and generates a boarding sequence.
- The boarding sequence is displayed in a user-friendly format, optimizing for seat proximity and booking order.

## API Endpoints

- **POST /api/boarding**: Accepts booking data and returns the optimized boarding sequence.

## Error Handling

The application includes error handling to manage invalid input and server errors gracefully, providing users with informative messages.

## Optimization

The boarding sequence generation is optimized based on seat proximity and booking IDs to ensure an efficient boarding process.

## License

This project is licensed under the MIT License.
