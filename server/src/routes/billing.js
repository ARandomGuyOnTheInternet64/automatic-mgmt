// server/routes/billing.js
import express from 'express';
import Bill from '../models/Bill.js';
import Table from '../models/Table.js';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

// Create a new bill
router.post('/', async (req, res) => {
  try {
    const { tableId, items } = req.body;

    if (!tableId || !items || !items.length) {
      return res.status(400).json({ message: 'Table ID or items missing' });
    }

    // Resolve menu items and get price
    const resolvedItems = await Promise.all(
      items.map(async (it) => {
        const menu = await MenuItem.findOne({ number: it.itemNumber });
        if (!menu) throw new Error(`Menu item ${it.itemNumber} not found`);
        return { menuItemId: menu._id, quantity: it.quantity, price: menu.price };
      })
    );

    // Calculate total
    const total = resolvedItems.reduce((sum, i) => sum + i.quantity * i.price, 0);

    // Save bill
    const newBill = new Bill({ tableId, items: resolvedItems, total });
    await newBill.save();

    // Mark table as available
    await Table.findByIdAndUpdate(tableId, { status: 'available' });

    res.json({ message: 'Bill created successfully', bill: newBill });
  } catch (err) {
    console.error('Error creating bill:', err);
    res.status(500).json({ message: 'Failed to create bill', error: err.message });
  }
});

// Get all bills
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate('tableId', 'number seats status')
      .populate('items.menuItemId', 'name price');

    res.json(bills);
  } catch (err) {
    console.error('Error fetching bills:', err);
    res.status(500).json({ message: 'Failed to fetch bills' });
  }
});

// Mark bill as paid
router.put('/:id/pay', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ message: 'Bill not found' });

    bill.isPaid = true;
    await bill.save();

    // Free up the table
    await Table.findByIdAndUpdate(bill.tableId, { status: 'available' });

    res.json({ message: 'Bill paid successfully', bill });
  } catch (err) {
    console.error('Error paying bill:', err);
    res.status(500).json({ message: 'Failed to pay bill' });
  }
});

export default router;
