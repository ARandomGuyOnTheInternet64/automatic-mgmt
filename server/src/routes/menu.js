import express from 'express';
import MenuItem from '../models/MenuItem.js';
const router = express.Router();

// GET all menu items
router.get('/', async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// Optional: Add menu items (admin)
router.post('/', async (req, res) => {
  const newItem = new MenuItem(req.body);
  await newItem.save();
  res.json(newItem);
});

export default router;
