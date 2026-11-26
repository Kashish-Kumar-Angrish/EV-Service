import { Router } from 'express';
import ContactMessage from '../models/ContactMessage.js';

const router = Router();
router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, serviceType, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) return res.status(400).json({ message: 'Name, email, and message are required.' });
    await ContactMessage.create({ name, email, phone, serviceType, message });
    return res.status(201).json({ message: 'Your message has been received.' });
  } catch (error) { return next(error); }
});
export default router;
