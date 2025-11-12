import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
});

export default mongoose.model('MenuItem', menuSchema);
