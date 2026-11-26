import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  serviceType: { type: String, trim: true },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
}, { timestamps: true });

export default mongoose.model('ContactMessage', contactMessageSchema);
