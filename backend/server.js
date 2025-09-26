import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';

import authRoutes from './src/routes/auth.js';
import ideaRoutes from './src/routes/ideas.js';
import { notFound, errorHandler } from './src/middleware/errorHandler.js';

dotenv.config();
if(!process.env.JWT_SECRET){
  console.warn('[WARN] JWT_SECRET is missing. Using a temporary dev secret. Set JWT_SECRET in backend/.env');
  process.env.JWT_SECRET = 'dev_secret_change_me';
}
const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/', (req, res) => res.json({ ok: true, msg: 'Student Idea Portal API' }));

app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
