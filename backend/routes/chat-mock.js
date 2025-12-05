const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Store chat history in memory (for demo)
const chatHistories = new Map();

// Mock AI responses for demo purposes (no OpenAI needed)
const mockResponses = {
  nonNutrition: [
    "I'm Dr. BetrFood, a certified nutritionist specializing in food and nutrition. I can only help with nutrition-related questions. For other topics, please consult an appropriate professional. Is there anything about food, diet, or nutrition I can help you with?",
    "I appreciate the question, but as a nutrition specialist, I focus exclusively on food and dietary advice. That topic is outside my scope. Would you like to discuss meal planning, nutrition goals, or healthy eating instead?"
  ],

  greetings: [
    "Hello! I'm Dr. BetrFood, your certified nutrition consultant. I specialize in clean eating, sustainable nutrition, and personalized meal planning. What nutrition goals can I help you achieve today?",
    "Hi there! I'm your professional nutritionist and I'm here to provide evidence-based dietary guidance. What would you like to know about food and nutrition?",
    "Welcome! As your nutrition expert, I can help with meal planning, macronutrient balance, food choices, and healthy eating strategies. How can I support your nutrition journey?"
  ],

  breakfast: [
    "For a healthy vegan breakfast high in protein, I recommend:\n\n1. **Tofu Scramble** - 15g protein\n   - Crumbled firm tofu with turmeric, nutritional yeast\n   - Served with whole grain toast and avocado\n\n2. **Overnight Oats with Protein** - 20g protein\n   - 1/2 cup oats + 1 scoop plant protein powder\n   - Chia seeds, almond butter, berries\n\n3. **Quinoa Breakfast Bowl** - 12g protein\n   - Cooked quinoa with almond milk\n   - Topped with nuts, seeds, and fruit\n\nAll are clean, sustainable, and will keep you energized!",

    "Great question! For muscle building on a vegan diet, try this breakfast:\n\n**High-Protein Smoothie Bowl** (30g protein)\n- 1 scoop vegan protein powder\n- 1 cup frozen berries\n- 1/2 banana\n- 2 tbsp hemp seeds\n- 1 tbsp almond butter\n- Topped with granola and fresh fruit\n\nThis provides complete amino acids and sustained energy!"
  ],

  protein: [
    "For muscle gain on a vegan diet, aim for **1.6-2.2g of protein per kg of body weight** daily.\n\nFor a 70kg (154lb) person, that's **112-154g protein/day**.\n\n**Top Vegan Protein Sources:**\n- Tofu/Tempeh: 15-20g per cup\n- Lentils: 18g per cup\n- Chickpeas: 15g per cup\n- Seitan: 75g per cup\n- Edamame: 17g per cup\n- Quinoa: 8g per cup\n- Plant protein powder: 20-25g per scoop\n\nSpread protein throughout the day for optimal muscle synthesis!",

    "The recommended protein intake varies by goal:\n\n**Maintenance:** 0.8-1.0g per kg body weight\n**Muscle Gain:** 1.6-2.2g per kg body weight\n**Fat Loss:** 1.8-2.4g per kg body weight\n\nAs a vegan building muscle, focus on complete protein sources and consider supplementing with plant-based protein powder for convenience."
  ],

  snacks: [
    "Here are 3 high-protein vegan snacks perfect for muscle building:\n\n1. **Edamame** (17g protein per cup)\n   - Steam and sprinkle with sea salt\n   - Portable and satisfying\n\n2. **Hummus with Veggies** (15g protein)\n   - 1/2 cup hummus\n   - Carrots, celery, bell peppers\n\n3. **Protein Energy Balls** (8g each)\n   - Dates, almond butter, protein powder, oats\n   - Make a batch for the week\n\nAll are clean, whole-food based, and delicious!",

    "Perfect timing for a snack! Try these protein-packed options:\n\n1. **Roasted Chickpeas** - Crunchy, 15g protein per cup\n2. **Nut Butter & Apple** - 8g protein, great fiber\n3. **Trail Mix** - Nuts, seeds, dried fruit - 10g protein\n\nThese will keep you satisfied between meals!"
  ],

  weightLoss: [
    "For healthy weight loss on a clean eating plan:\n\n**Key Principles:**\n1. Create a 300-500 calorie deficit\n2. Prioritize whole, unprocessed foods\n3. Eat plenty of vegetables (low calorie, high nutrients)\n4. Include lean proteins to preserve muscle\n5. Stay hydrated (2-3L water daily)\n\n**Sample Day:**\n- Breakfast: Oatmeal with berries\n- Lunch: Large salad with chickpeas\n- Dinner: Stir-fried tofu with vegetables\n- Snacks: Fruit, nuts (portion controlled)\n\nFocus on progress, not perfection!",
  ],

  mealPlan: [
    "I'd be happy to help with meal planning! Here's a simple 1-day vegan meal plan:\n\n**Breakfast:** Smoothie bowl with protein powder, berries, granola\n**Snack:** Apple with almond butter\n**Lunch:** Buddha bowl with quinoa, roasted chickpeas, tahini\n**Snack:** Hummus with carrots\n**Dinner:** Lentil curry with brown rice and steamed broccoli\n\nThis provides ~2000 calories, 100g+ protein, and tons of nutrients!",
  ],

  carbs: [
    "Carbohydrates are essential for energy! Here's what you need to know:\n\n**Good Carb Sources:**\n- Whole grains (oats, quinoa, brown rice)\n- Sweet potatoes\n- Fruits\n- Legumes\n- Vegetables\n\n**Daily Intake:**\n- Active individuals: 3-5g per kg body weight\n- Endurance athletes: 5-7g per kg\n\nTime your carbs around workouts for best performance. Don't fear carbs - they fuel your body!",
  ],

  supplements: [
    "For a vegan diet, consider these supplements:\n\n**Essential:**\n- B12 (1000mcg daily) - not found in plants\n- Vitamin D3 (2000 IU) - if limited sun exposure\n\n**Beneficial:**\n- Omega-3 (algae-based EPA/DHA)\n- Iron (if levels are low)\n- Zinc (15-20mg)\n- Protein powder (convenience)\n\nAlways get blood work done to identify actual deficiencies. Most nutrients can come from whole foods!",
  ],

  general: [
    "That's a great nutrition question! For personalized advice, I recommend:\n\n1. Focus on whole, unprocessed foods\n2. Eat a variety of colorful vegetables\n3. Stay hydrated throughout the day\n4. Listen to your body's hunger cues\n5. Plan meals ahead when possible\n\nClean eating is about choosing quality ingredients that nourish your body. What specific aspect of nutrition would you like to explore?",

    "I'm here to help with all your nutrition questions! Some areas I can assist with:\n\n- Meal planning and recipes\n- Macronutrient calculations\n- Food substitutions for dietary restrictions\n- Nutrition for specific goals (weight loss, muscle gain, etc.)\n- Clean eating tips\n- Understanding food labels\n\nWhat would you like to know more about?",
  ]
};

// Simple keyword matching for responses
function getMockResponse(userMessage, userData) {
  const msg = userMessage.toLowerCase();

  // Check for non-nutrition topics (reject them)
  const nonNutritionKeywords = [
    'weather', 'politics', 'sports', 'movie', 'music', 'game', 'news',
    'technology', 'phone', 'computer', 'car', 'travel', 'job', 'work',
    'school', 'study', 'homework', 'coding', 'programming'
  ];

  const isNonNutrition = nonNutritionKeywords.some(keyword => msg.includes(keyword));
  if (isNonNutrition) {
    return getRandomResponse('nonNutrition');
  }

  // Add user context to greeting
  if (msg.match(/\b(hi|hello|hey|greetings)\b/)) {
    let greeting = getRandomResponse('greetings');
    if (userData && (userData.goals?.length > 0 || userData.dietaryRestrictions?.length > 0)) {
      greeting += `\n\nI see you're working on: ${userData.goals?.join(', ') || 'general health'}`;
      if (userData.dietaryRestrictions?.length > 0) {
        greeting += `\nI'll make sure all suggestions respect your ${userData.dietaryRestrictions.join(', ')} preferences.`;
      }
      if (userData.allergies?.length > 0) {
        greeting += `\n⚠️ I'll avoid any foods with ${userData.allergies.join(', ')} to keep you safe.`;
      }
    }
    return greeting;
  }

  // Check for breakfast
  if (msg.match(/\b(breakfast|morning meal)\b/)) {
    return getRandomResponse('breakfast');
  }

  // Check for protein
  if (msg.match(/\b(protein|how much protein)\b/)) {
    return getRandomResponse('protein');
  }

  // Check for snacks
  if (msg.match(/\b(snack|snacks)\b/)) {
    return getRandomResponse('snacks');
  }

  // Check for weight loss
  if (msg.match(/\b(weight loss|lose weight|fat loss)\b/)) {
    return getRandomResponse('weightLoss');
  }

  // Check for meal plan
  if (msg.match(/\b(meal plan|diet plan|meal planning)\b/)) {
    return getRandomResponse('mealPlan');
  }

  // Check for carbs
  if (msg.match(/\b(carb|carbs|carbohydrate)\b/)) {
    return getRandomResponse('carbs');
  }

  // Check for supplements
  if (msg.match(/\b(supplement|supplements|vitamins)\b/)) {
    return getRandomResponse('supplements');
  }

  // Default response
  return getRandomResponse('general');
}

function getRandomResponse(category) {
  const responses = mockResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

// Chat with AI nutritionist (MOCK VERSION - No OpenAI needed)
router.post('/message', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;
    const userEmail = req.user.email;

    // Get user profile data
    const authModule = require('./auth');
    const userData = authModule.getUserByEmail(userEmail);

    // Get or create chat history for user
    if (!chatHistories.has(userId)) {
      chatHistories.set(userId, []);
    }

    const history = chatHistories.get(userId);

    // Add user message to history
    history.push({
      role: 'user',
      content: message
    });

    // Simulate AI thinking delay (makes it feel more real)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    // Get mock AI response with user profile consideration
    let aiResponse = getMockResponse(message, userData);

    // Add personalized safety notes based on user profile
    if (userData) {
      const restrictions = [];
      const allergies = [];

      if (userData.dietaryRestrictions && userData.dietaryRestrictions.length > 0) {
        restrictions.push(...userData.dietaryRestrictions);
      }
      if (userData.allergies && userData.allergies.length > 0) {
        allergies.push(...userData.allergies);
      }

      // If response mentions food, add profile-aware safety notes
      const mentionsFood = aiResponse.match(/\b(protein|carb|food|eat|meal|breakfast|lunch|dinner)\b/i);

      if (mentionsFood && (restrictions.length > 0 || allergies.length > 0)) {
        // Check for conflicts with restrictions
        const hasRestrictionConflict = restrictions.some(restriction =>
          aiResponse.toLowerCase().includes(restriction.toLowerCase()) ||
          (restriction === 'vegan' && (aiResponse.match(/\b(chicken|beef|fish|egg|dairy|milk|cheese)\b/i))) ||
          (restriction === 'gluten-free' && (aiResponse.match(/\b(bread|pasta|wheat|seitan)\b/i)))
        );

        const hasAllergyConflict = allergies.some(allergy =>
          aiResponse.toLowerCase().includes(allergy.toLowerCase())
        );

        if (hasRestrictionConflict || hasAllergyConflict) {
          // Response conflicts - add warning and filter
          aiResponse = `⚠️ I've adjusted my recommendations for your profile:\n` +
            `${restrictions.length > 0 ? `• Dietary: ${restrictions.join(', ')}\n` : ''}` +
            `${allergies.length > 0 ? `• Allergies: ${allergies.join(', ')}\n` : ''}\n` +
            aiResponse.split('\n').filter(line => {
              const lineLC = line.toLowerCase();
              return !restrictions.some(r => lineLC.includes(r)) &&
                     !allergies.some(a => lineLC.includes(a));
            }).join('\n');
        } else {
          // No conflicts - add confirmation note
          const profileNote = [];
          if (userData.goals?.length > 0) {
            profileNote.push(`✅ Aligned with your goals: ${userData.goals.join(', ')}`);
          }
          if (restrictions.length > 0) {
            profileNote.push(`✅ Compatible with ${restrictions.join(', ')} diet`);
          }
          if (allergies.length > 0) {
            profileNote.push(`✅ Safe - no ${allergies.join(', ')}`);
          }

          if (profileNote.length > 0) {
            aiResponse += `\n\n━━━━━━━━━━━━━━━━━━━━━━━━━\n${profileNote.join('\n')}`;
          }
        }
      }
    }

    // Add AI response to history
    history.push({
      role: 'assistant',
      content: aiResponse
    });

    // Keep only last 20 messages to manage memory
    if (history.length > 20) {
      chatHistories.set(userId, history.slice(-20));
    }

    res.json({
      response: aiResponse,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      error: 'Failed to get AI response',
      details: error.message
    });
  }
});

// Get chat history
router.get('/history', authMiddleware, (req, res) => {
  const userId = req.user.id;
  const history = chatHistories.get(userId) || [];

  res.json({ history });
});

// Clear chat history
router.delete('/history', authMiddleware, (req, res) => {
  const userId = req.user.id;
  chatHistories.delete(userId);
  res.json({ message: 'Chat history cleared' });
});

module.exports = router;
