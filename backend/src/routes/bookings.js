import { Router } from 'express';
import Booking from '../models/Booking.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const services = new Map([
  [1, ['Battery Health Check', 999]], [2, ['EV Charging Setup', 4999]], [3, ['Battery Replacement', 25000]], [4, ['Motor Repair', 7000]], [5, ['Software Update', 1999]],
  [6, ['Roadside Assistance', 1499]], [7, ['EV General Service', 2999]], [8, ['Charging Port Repair', 1800]], [9, ['Brake Inspection', 1200]], [10, ['Tyre Replacement', 6000]],
  [11, ['Wheel Alignment', 1500]], [12, ['Coolant Check', 800]], [13, ['Air Filter Cleaning', 500]], [14, ['Interior Cleaning', 1200]], [15, ['Exterior Wash', 700]],
  [16, ['Battery Charging', 500]], [17, ['Pickup & Drop', 999]], [18, ['Suspension Repair', 8500]], [19, ['Lighting Repair', 2000]], [20, ['Full EV Inspection', 3500]],
]);

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { serviceId, name, email, phone, pickupDate, pickupState, pickupLocation, pickupTime } = req.body;
    const service = services.get(Number(serviceId));
    if (!service) return res.status(400).json({ message: 'Please select a valid service.' });
    if (!name?.trim() || !email?.trim() || !pickupDate || !pickupLocation?.trim()) return res.status(400).json({ message: 'Name, email, date, and pickup location are required.' });
    const date = new Date(pickupDate);
    if (Number.isNaN(date.getTime())) return res.status(400).json({ message: 'Please provide a valid pickup date.' });
    const booking = await Booking.create({ serviceId: Number(serviceId), serviceName: service[0], price: service[1], customer: { name, email, phone }, pickupDate: date, pickupState, pickupLocation, pickupTime, user: req.user?.sub });
    return res.status(201).json({ message: 'Booking confirmed.', booking });
  } catch (error) { return next(error); }
});

router.get('/mine', requireAuth, async (req, res, next) => {
  try { return res.json({ bookings: await Booking.find({ user: req.user.sub }).sort({ createdAt: -1 }) }); }
  catch (error) { return next(error); }
});

export default router;
