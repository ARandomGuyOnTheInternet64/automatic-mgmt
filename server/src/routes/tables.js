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

export default router;
