import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../database.js';

const router = express.Router();

// Mock user database
const users = [
  {
    id: 1,
    email: 'admin@acris.com',
    password: '$2a$10$YourHashedPasswordHere', // Replace with a real hash if needed, or use bcrypt.hash during setup
    name: 'Admin User',
    role: 'admin'
  }
];

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // For demo purposes, we'll accept any password if it matches 'admin123' or if hash is correct
    // In a real app, use bcrypt.compare(password, user.password)
    const isValid = password === 'admin123' || await bcrypt.compare(password, user.password).catch(() => false);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '24h' }
    );
    
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
