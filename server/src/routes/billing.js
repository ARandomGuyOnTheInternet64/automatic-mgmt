import express from 'express';
import MenuItem from '../models/MenuItem.js';
const router = express.Router();

let bills = []; // simple in-memory storage for demo

// GET all bills
router.get('/', (req, res) => {
  res.json(bills);
});

// CREATE bill
router.post('/', async (req, res) => {
  const { tableId, items } = req.body;

  // Calculate total
  let total = 0;
  for (let i of items) {
    const menuItem = await MenuItem.findById(i.menuItemId);
    total += menuItem.price * i.quantity;
  }

  const bill = { id: bills.length + 1, tableId, items, total, createdAt: new Date() };
  bills.push(bill);

  res.json(bill);
});

export default router;
