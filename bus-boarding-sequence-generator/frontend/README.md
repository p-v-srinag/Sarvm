# Frontend — Bus Boarding Sequence Generator

Run the frontend (Create React App):

```bash
cd frontend
npm install
npm start
```

UI features:
- Upload a CSV (`Booking_ID,Seats`) to generate boarding sequence.
- Paste JSON bookings (array or `{ "bookings": [...] }`) in the textarea and generate.
- Visual seat map shows booking IDs and sequence numbers on seats.

Notes
- The frontend calls the backend endpoints at `http://localhost:5000/api/boarding-sequence` and `/api/boarding-sequence/generate`.

Troubleshooting: OpenSSL / webpack error on Node 17+
------------------------------------------------
If you see an error like `ERR_OSSL_EVP_UNSUPPORTED` when running `npm start`, your Node/OpenSSL combination is incompatible with the default webpack hashing. The project includes a start script that sets `NODE_OPTIONS=--openssl-legacy-provider` via `cross-env` to work around this.

If you modified package.json, run:
```bash
cd frontend
npm install
npm start
```

Also avoid copying shell comment characters (`# ...`) into terminal commands — the shell interprets them differently.
# Bus Boarding Sequence Generator

This project is a Bus Boarding Sequence Generator built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to input booking data and generates a boarding sequence based on seat proximity and booking IDs.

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
├── README.md
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## Usage

- Access the frontend application in your browser at `http://localhost:3000`.
- Input booking data in the specified format to generate the boarding sequence.
- The application will display the boarding order based on seat proximity and booking IDs.

## Features

- User-friendly interface for inputting booking data.
- Optimized boarding sequence generation based on seat proximity.
- Error handling for invalid input formats.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License.