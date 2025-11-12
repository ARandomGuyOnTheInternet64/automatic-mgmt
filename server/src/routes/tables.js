import express from 'express';
import Table from '../models/Table.js';
const router = express.Router();

// GET all tables
router.get('/', async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
});

// Optional: Create table
router.post('/', async (req, res) => {
  const table = new Table(req.body);
  await table.save();
  res.json(table);
});

router.patch('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const table = await Table.findById(id);
    if (!table) return res.status(404).json({ message: 'Table not found' });

    table.status = status;
    await table.save();

    res.json({ message: 'Table status updated', table });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update table status' });
  }
});
export default router;
