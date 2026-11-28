# EV Service API

Express and MongoDB API for the React app.

## Run locally

1. Install Node.js and MongoDB (or provide a MongoDB Atlas connection string).
2. From this directory, run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
4. Run `npm run dev` for development or `npm start` to run the API.

The API listens on port 5000 by default. Set `CLIENT_ORIGIN` to the deployed frontend origin; multiple allowed origins can be comma separated. `http://localhost:5173` is also allowed for local development. In the frontend, set `VITE_API_URL` to the API base URL (including `/api`) when the API is not at `http://localhost:5000/api`.

## Routes

- `GET /api/health`
- `POST /api/auth/signup` — `{ name, email, password }`
- `POST /api/auth/login` — `{ email, password }`
- `POST /api/bookings` — authenticated; `{ serviceId, name, email, phone, pickupDate, pickupState, pickupLocation, pickupTime }`
- `GET /api/bookings/mine` — authenticated booking history
- `POST /api/contact` — `{ name, email, phone, serviceType, message }`

Successful signup and login return `{ token, user }`. Send the token as `Authorization: Bearer <token>` for protected routes. Passwords are stored as bcrypt hashes. Bookings and contact messages are stored in MongoDB.
