import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './db.js';
import menuRoutes from './routes/menu.js';
import tablesRoutes from './routes/tables.js';
import billingRoutes from './routes/billing.js';
import authRoutes from './routes/auth.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/menu', menuRoutes);
app.use('/tables', tablesRoutes);
app.use('/billing', billingRoutes);
app.use('/auth', authRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
