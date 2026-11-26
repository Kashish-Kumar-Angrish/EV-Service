import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  serviceId: { type: Number, required: true },
  serviceName: { type: String, required: true },
  price: { type: Number, required: true },
  customer: {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
  },
  pickupDate: { type: Date, required: true },
  pickupState: { type: String, trim: true },
  pickupLocation: { type: String, required: true, trim: true },
  pickupTime: { type: String, trim: true },
  status: { type: String, enum: ['confirmed', 'cancelled', 'completed'], default: 'confirmed' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
