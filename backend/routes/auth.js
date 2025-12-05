const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

// In-memory user storage (for demo purposes)
const users = new Map();

// Helper function to get user by email (exported for other modules)
const getUserByEmail = (email) => {
  return users.get(email);
};

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, goals, dietaryRestrictions, allergies } = req.body;

    if (users.has(email)) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    const user = {
      id: userId,
      email,
      password: hashedPassword,
      name,
      goals: goals || [],
      dietaryRestrictions: dietaryRestrictions || [],
      allergies: allergies || [],
      createdAt: new Date()
    };

    users.set(email, user);

    const token = jwt.sign({ id: userId, email }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: userId,
        email,
        name,
        goals,
        dietaryRestrictions,
        allergies
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.get(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        goals: user.goals,
        dietaryRestrictions: user.dietaryRestrictions,
        allergies: user.allergies
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
});

module.exports = router;
module.exports.getUserByEmail = getUserByEmail;
