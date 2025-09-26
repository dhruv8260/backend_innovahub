import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { registerValidator, loginValidator } from '../utils/validators.js';
import { readUsers, writeUsers } from '../db/fsdb.js';

const router = express.Router();

router.post('/register', registerValidator, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password, role } = req.body;
  const users = readUsers();
  if (users.some(u => u.email.toLowerCase() == email.toLowerCase())) {
    return res.status(409).json({ error: 'Email already registered' });
  }
  const id = 'u_' + Date.now();
  const passwordHash = bcrypt.hashSync(password, 10);
  const user = { id, name, email, passwordHash, role };
  users.push(user);
  writeUsers(users);
  const token = jwt.sign({ id, role, name, email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id, name, email, role } });
});

router.post('/login', loginValidator, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

export default router;
