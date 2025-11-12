import express from 'express';
import Bill from '../models/Bill.js';
import Table from '../models/Table.js';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

// Create bill
router.post('/', async (req, res) => {
  try {
    const { tableId, items } = req.body; // items = [{ menuNumber, quantity }]

    // Resolve menuNumber -> menuItemId + fetch price
    const resolvedItems = await Promise.all(
      items.map(async (it) => {
        const menu = await MenuItem.findOne({ number: it.menuNumber });
        if (!menu) throw new Error(`Menu item ${it.menuNumber} not found`);
        return { menuItemId: menu._id, quantity: it.quantity, price: menu.price };
      })
    );

    // Calculate total using resolved prices
    const total = resolvedItems.reduce(
      (sum, i) => sum + i.quantity * i.price,
      0
    );

    // Remove price before saving items in Bill schema if schema only expects menuItemId + quantity
    const billItems = resolvedItems.map(({ menuItemId, quantity }) => ({ menuItemId, quantity }));

    const newBill = new Bill({ tableId, items: billItems, total });
    await newBill.save();

    // Mark table available
    await Table.findByIdAndUpdate(tableId, { status: 'available' });

    res.json({ message: 'Bill created successfully', bill: newBill });
  } catch (err) {
    console.error('Error creating bill:', err);
    res.status(500).json({ message: err.message || 'Failed to create bill' });
  }
});

// Get bills
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate('tableId', 'number status')
      .populate('items.menuItemId', 'name price number description');
    res.json(bills);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch bills' });
  }
});

export default router;
