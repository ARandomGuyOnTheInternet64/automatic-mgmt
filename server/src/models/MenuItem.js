import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  number: Number
});

export default mongoose.model('MenuItem', menuSchema);
