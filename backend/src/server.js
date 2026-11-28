import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { rateLimit } from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import bookingRoutes from './routes/bookings.js';
import contactRoutes from './routes/contact.js';

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) throw new Error('Set MONGODB_URI and JWT_SECRET in backend/.env.');
const app = express();
const configuredOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => {
    try {
      return new URL(origin).origin;
    } catch {
      throw new Error(`Invalid origin in CLIENT_ORIGIN: ${origin}`);
    }
  });
const origins = new Set([
  'http://localhost:5173',
  'https://ev-service-lemon.vercel.app',
  ...configuredOrigins,
]);
app.disable('x-powered-by');
app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || origins.has(origin));
  },
}));
app.use(express.json({ limit: '20kb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }), authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), contactRoutes);
app.use((req, res) => res.status(404).json({ message: `Route ${req.method} ${req.path} not found.` }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' });
  return res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

const port = Number(process.env.PORT || 5000);
await mongoose.connect(process.env.MONGODB_URI);
console.log("Database connected successfully")
app.listen(port, () => console.log(`EV Service API listening on port ${port}`));
