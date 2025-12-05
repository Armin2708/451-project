const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const axios = require('axios');

// Store nutrition logs in memory (for demo)
const nutritionLogs = new Map();

// USDA FoodData Central API (you'll need to get a free API key from https://fdc.nal.usda.gov/api-key-signup.html)
const USDA_API_KEY = process.env.USDA_API_KEY || 'DEMO_KEY';

// Search foods
router.get('/search', authMiddleware, async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: 'Query parameter required' });
    }

    // Mock food database for demo (replace with actual USDA API call in production)
    const mockFoods = [
      // Proteins
      { id: 1, name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g' },
      { id: 2, name: 'Salmon', calories: 208, protein: 20, carbs: 0, fat: 13, serving: '100g' },
      { id: 3, name: 'Ground Beef (lean)', calories: 250, protein: 26, carbs: 0, fat: 17, serving: '100g' },
      { id: 4, name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fat: 11, serving: '2 large eggs' },
      { id: 5, name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 0.4, serving: '170g cup' },
      { id: 6, name: 'Tofu', calories: 76, protein: 8, carbs: 1.9, fat: 4.8, serving: '100g' },
      { id: 7, name: 'Tuna (canned)', calories: 116, protein: 26, carbs: 0, fat: 0.8, serving: '100g' },

      // Carbs
      { id: 8, name: 'Brown Rice', calories: 112, protein: 2.6, carbs: 24, fat: 0.9, serving: '100g cooked' },
      { id: 9, name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, serving: '100g' },
      { id: 10, name: 'Oatmeal', calories: 389, protein: 17, carbs: 66, fat: 7, serving: '100g dry' },
      { id: 11, name: 'Quinoa', calories: 120, protein: 4.4, carbs: 21, fat: 1.9, serving: '100g cooked' },
      { id: 12, name: 'Whole Wheat Bread', calories: 247, protein: 13, carbs: 41, fat: 3.4, serving: '100g (3 slices)' },
      { id: 13, name: 'Pasta (whole wheat)', calories: 124, protein: 5.3, carbs: 26, fat: 0.5, serving: '100g cooked' },
      { id: 14, name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: '1 medium' },

      // Vegetables
      { id: 15, name: 'Broccoli', calories: 55, protein: 3.7, carbs: 11, fat: 0.6, serving: '100g' },
      { id: 16, name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, serving: '100g' },
      { id: 17, name: 'Bell Peppers', calories: 31, protein: 1, carbs: 6, fat: 0.3, serving: '100g' },
      { id: 18, name: 'Carrots', calories: 41, protein: 0.9, carbs: 10, fat: 0.2, serving: '100g' },
      { id: 19, name: 'Kale', calories: 49, protein: 4.3, carbs: 9, fat: 0.9, serving: '100g' },

      // Fats
      { id: 20, name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, serving: '100g (1/2 avocado)' },
      { id: 21, name: 'Almonds', calories: 579, protein: 21, carbs: 22, fat: 50, serving: '100g (handful)' },
      { id: 22, name: 'Peanut Butter', calories: 588, protein: 25, carbs: 20, fat: 50, serving: '100g (3 tbsp)' },
      { id: 23, name: 'Olive Oil', calories: 884, protein: 0, carbs: 0, fat: 100, serving: '100ml (7 tbsp)' },
      { id: 24, name: 'Walnuts', calories: 654, protein: 15, carbs: 14, fat: 65, serving: '100g' },

      // Protein Alternatives
      { id: 25, name: 'Lentils', calories: 116, protein: 9, carbs: 20, fat: 0.4, serving: '100g cooked' },
      { id: 26, name: 'Chickpeas', calories: 164, protein: 8.9, carbs: 27, fat: 2.6, serving: '100g cooked' },
      { id: 27, name: 'Black Beans', calories: 132, protein: 8.9, carbs: 24, fat: 0.5, serving: '100g cooked' },
      { id: 28, name: 'Edamame', calories: 122, protein: 11, carbs: 10, fat: 5, serving: '100g' },

      // Dairy
      { id: 29, name: 'Milk (2%)', calories: 50, protein: 3.3, carbs: 4.8, fat: 2, serving: '100ml' },
      { id: 30, name: 'Cheese (cheddar)', calories: 402, protein: 25, carbs: 1.3, fat: 33, serving: '100g' },
      { id: 31, name: 'Cottage Cheese', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, serving: '100g' },

      // Snacks/Other
      { id: 32, name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, serving: '1 medium' },
      { id: 33, name: 'Protein Shake', calories: 120, protein: 25, carbs: 3, fat: 1.5, serving: '1 scoop' },
      { id: 34, name: 'Rice Cakes', calories: 387, protein: 7.5, carbs: 82, fat: 2.8, serving: '100g (7 cakes)' }
    ];

    const filtered = mockFoods.filter(food =>
      food.name.toLowerCase().includes(query.toLowerCase())
    );

    res.json({ foods: filtered });
  } catch (error) {
    res.status(500).json({ error: 'Search failed', details: error.message });
  }
});

// Log meal
router.post('/log', authMiddleware, async (req, res) => {
  try {
    const { foodName, calories, protein, carbs, fat, serving, mealType } = req.body;
    const userId = req.user.id;

    if (!nutritionLogs.has(userId)) {
      nutritionLogs.set(userId, []);
    }

    // Convert string values to numbers to ensure proper calculations
    const log = {
      id: Date.now(),
      foodName,
      calories: parseFloat(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fat: parseFloat(fat) || 0,
      serving,
      mealType: mealType || 'snack',
      timestamp: new Date()
    };

    nutritionLogs.get(userId).push(log);

    res.status(201).json({
      message: 'Meal logged successfully',
      log
    });
  } catch (error) {
    console.error('Nutrition log error:', error);
    res.status(500).json({ error: 'Failed to log meal', details: error.message });
  }
});

// Get nutrition logs
router.get('/logs', authMiddleware, (req, res) => {
  try {
    const userId = req.user.id;
    const logs = nutritionLogs.get(userId) || [];

    // Get today's logs
    const today = new Date().toDateString();
    const todayLogs = logs.filter(log =>
      new Date(log.timestamp).toDateString() === today
    );

    // Calculate totals (ensure numbers for proper math)
    const totals = todayLogs.reduce((acc, log) => ({
      calories: acc.calories + (parseFloat(log.calories) || 0),
      protein: acc.protein + (parseFloat(log.protein) || 0),
      carbs: acc.carbs + (parseFloat(log.carbs) || 0),
      fat: acc.fat + (parseFloat(log.fat) || 0)
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    res.json({
      logs: todayLogs,
      totals,
      allLogs: logs
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get logs', details: error.message });
  }
});

// Delete log
router.delete('/logs/:id', authMiddleware, (req, res) => {
  try {
    const userId = req.user.id;
    const logId = parseInt(req.params.id);

    const logs = nutritionLogs.get(userId) || [];
    const filtered = logs.filter(log => log.id !== logId);

    nutritionLogs.set(userId, filtered);

    res.json({ message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete log', details: error.message });
  }
});

module.exports = router;
