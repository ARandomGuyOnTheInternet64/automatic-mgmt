import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  seats: { type: Number, required: true },
  status: { type: String, enum: ['available', 'occupied'], default: 'available' },
});

export default mongoose.model('Table', tableSchema);
