import express from 'express';
import MenuItem from '../models/MenuItem.js'; // make sure this path is correct

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const menu = await MenuItem.find();
    res.json(menu);
  } catch (err) {
    console.error('Error fetching menu:', err);
    res.status(500).json({ message: 'Failed to fetch menu items' });
  }
});

export default router;
