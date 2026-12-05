# EV Service

EV Service is a full-stack electric vehicle servicing platform for browsing EV services, creating an account, and reserving an appointment with pickup details.

**Live frontend:** https://ev-service-lemon.vercel.app

## Features

- Responsive React interface with dedicated home, service, login, signup, and contact pages
- GSAP-powered homepage entrance and scroll-reveal animations, with reduced-motion support
- 20 EV service options, including battery checks, charging setup, repairs, inspection, cleaning, and roadside assistance
- User registration and login with JWT authentication
- Protected service and booking routes
- Online booking form with service, appointment date, pickup time, location, customer name, email, and phone
- MongoDB-backed booking history for the logged-in user
- Contact form that stores enquiries in MongoDB
- Password hashing with bcrypt
- CORS configuration and rate limiting for authentication and contact endpoints

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router
- Tailwind CSS 4
- GSAP with `@gsap/react` and ScrollTrigger
- React Icons
- React Toastify

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JSON Web Tokens
- bcryptjs
- CORS
- express-rate-limit

## Project Structure

```text
EV-Service/
├── frontend/
│   ├── public/
│   └── src/
│       ├── animations/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
└── backend/
    ├── src/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── server.js
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB locally or a MongoDB Atlas connection string

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd EV-Service

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure the backend

Create `backend/.env` using the provided example:

```bash
cd backend
cp .env.example .env
```

Set the following values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ev_service
JWT_SECRET=replace-this-with-a-long-random-secret
CLIENT_ORIGIN=http://localhost:5173
```

For a deployed frontend, add its origin to `CLIENT_ORIGIN`. Multiple origins can be separated by commas.

### 3. Start the backend

```bash
cd backend
npm run dev
```

The API runs at `http://localhost:5000` by default.

### 4. Configure the frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend also defaults to `http://localhost:5000/api` when `VITE_API_URL` is not set.

### 5. Start the frontend

```bash
cd frontend
npm run dev
```

Open the local Vite URL, normally `http://localhost:5173`.

## API Routes

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| `GET` | `/api/health` | None | Health check |
| `POST` | `/api/auth/signup` | None | Create a user account |
| `POST` | `/api/auth/login` | None | Log in and receive a JWT |
| `POST` | `/api/bookings` | Bearer token | Create a service booking |
| `GET` | `/api/bookings/mine` | Bearer token | Get the logged-in user's bookings |
| `POST` | `/api/contact` | None | Submit a contact enquiry |

Example signup request:

```json
{
  "name": "EV Owner",
  "email": "owner@example.com",
  "password": "at-least-8-characters"
}
```

For protected routes, send the returned token in the authorization header:

```text
Authorization: Bearer <token>
```

## Available Scripts

### Backend

```bash
npm run dev   # Run with Nodemon
npm start     # Run the API
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Deployment

### Frontend

The frontend is configured for Vercel:

1. Set the Vercel project root directory to `frontend`.
2. Set `VITE_API_URL` to the deployed API URL, including `/api`.
3. Build the project with `npm run build`.

The included `frontend/vercel.json` rewrites all routes to `index.html`, allowing direct access and refreshes of React Router pages.

Example:

```env
VITE_API_URL=https://your-api-host.example.com/api
```

### Backend

Deploy `backend` to a Node.js host and configure:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_ORIGIN`
- `PORT` if required by the host

`CLIENT_ORIGIN` should contain the deployed frontend origin.

## Security Notes

- JWT tokens expire after 7 days.
- Passwords are stored as bcrypt hashes.
- Authentication requests are rate limited to 30 requests per 15 minutes.
- Contact requests are rate limited to 10 requests per 15 minutes.
- Never commit real database credentials or JWT secrets.
