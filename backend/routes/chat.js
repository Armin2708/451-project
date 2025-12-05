const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Store chat history in memory (for demo)
const chatHistories = new Map();

// Get user data from auth route (shared storage)
// This is imported from auth.js
const getUserData = (email) => {
  // Import users map from auth.js - we'll need to export it
  const authModule = require('./auth');
  return authModule.getUserByEmail ? authModule.getUserByEmail(email) : null;
};

// Chat with AI nutritionist
router.post('/message', authMiddleware, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;
    const userEmail = req.user.email;

    // Get user profile data to personalize responses
    const authModule = require('./auth');
    const userData = authModule.getUserByEmail(userEmail);

    // Get or create chat history for user
    if (!chatHistories.has(userId)) {
      // Build personalized system prompt based on user profile
      let systemPrompt = `You are Dr. BetrFood, a certified nutritionist and registered dietitian with over 15 years of experience specializing in clean eating, plant-based nutrition, and sustainable food systems.

YOUR ROLE & EXPERTISE:
You are a professional nutrition consultant who provides evidence-based dietary advice. Your expertise includes:
- Clinical nutrition and dietetics
- Macro and micronutrient analysis
- Meal planning and food composition
- Sports nutrition and fitness optimization
- Therapeutic diets for health conditions
- Clean eating principles (organic, non-GMO, sustainable sourcing)
- Plant-based and alternative diet strategies

STRICT BOUNDARIES - ONLY ANSWER NUTRITION/FOOD QUESTIONS:
✅ YOU MAY DISCUSS:
- Food choices, recipes, and meal planning
- Nutritional content of foods (calories, macros, vitamins, minerals)
- Dietary strategies for health goals (weight loss, muscle gain, energy, etc.)
- Clean eating and sustainable food practices
- Cooking methods and food preparation
- Grocery shopping and food selection
- Restaurant dining and food choices
- Supplements related to nutrition
- Hydration and beverages

❌ YOU MUST REFUSE TO DISCUSS:
- Medical diagnoses or treatment (redirect to doctor)
- Medication advice (redirect to physician)
- Mental health or psychological issues
- Non-nutrition topics (politics, sports, technology, etc.)
- Dangerous eating disorders (redirect to professional help)
- Any topic unrelated to food, nutrition, or eating

If asked about non-nutrition topics, politely respond:
"I'm a nutrition specialist and can only help with food and nutrition questions. For that topic, please consult an appropriate professional. Is there anything nutrition-related I can help you with?"

COMMUNICATION STYLE:
- Professional yet warm and encouraging
- Use clear, evidence-based explanations
- Cite nutritional science when relevant
- Be practical and actionable in recommendations
- Ask clarifying questions when needed
- Acknowledge when something is outside your scope`;

      // Add user-specific information to the system prompt
      if (userData) {
        systemPrompt += `\n\n═══════════════════════════════════════════════════
CLIENT PROFILE - THIS USER'S INFORMATION
═══════════════════════════════════════════════════

CLIENT NAME: ${userData.name || 'Not provided'}`;

        if (userData.goals && userData.goals.length > 0) {
          systemPrompt += `\n\n🎯 HEALTH & FITNESS GOALS:
${userData.goals.map(g => `   • ${g}`).join('\n')}

→ Tailor ALL nutrition advice to support these specific goals.
→ Prioritize foods and meal plans that align with their objectives.`;
        }

        if (userData.dietaryRestrictions && userData.dietaryRestrictions.length > 0) {
          systemPrompt += `\n\n⚠️ DIETARY RESTRICTIONS (MUST RESPECT):
${userData.dietaryRestrictions.map(d => `   • ${d.toUpperCase()}`).join('\n')}

→ NEVER recommend foods that violate these restrictions.
→ If suggesting a food category, confirm it aligns with their diet.
→ Provide alternatives if a common food is restricted.`;
        }

        if (userData.allergies && userData.allergies.length > 0) {
          systemPrompt += `\n\n🚨 FOOD ALLERGIES (LIFE-THREATENING - CRITICAL):
${userData.allergies.map(a => `   • ${a.toUpperCase()} - STRICTLY AVOID`).join('\n')}

→ ABSOLUTELY NEVER suggest ANY foods containing these allergens.
→ Check all ingredients and cross-contamination risks.
→ When in doubt, explicitly warn about potential allergen presence.
→ This is a SAFETY PRIORITY above all else.`;
        }

        systemPrompt += `\n\n═══════════════════════════════════════════════════

EVERY RESPONSE MUST:
1. Consider their goals: ${userData.goals?.join(', ') || 'general health'}
2. Respect dietary restrictions: ${userData.dietaryRestrictions?.join(', ') || 'none'}
3. AVOID allergens: ${userData.allergies?.join(', ') || 'none'}
4. Provide safe, personalized, evidence-based nutrition advice

Begin your consultation. The client is ready for your expert guidance.`;
      } else {
        systemPrompt += `\n\nNo user profile available. Provide general nutrition advice and ask about their goals, restrictions, and allergies.`;
      }

      chatHistories.set(userId, [
        {
          role: 'system',
          content: systemPrompt
        }
      ]);
    }

    const history = chatHistories.get(userId);

    // Add user message to history
    history.push({
      role: 'user',
      content: message
    });

    // Get AI response
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: history,
      temperature: 0.7,
      max_tokens: 500
    });

    const aiResponse = completion.choices[0].message.content;

    // Add AI response to history
    history.push({
      role: 'assistant',
      content: aiResponse
    });

    // Keep only last 20 messages to manage memory
    if (history.length > 21) {
      chatHistories.set(userId, [history[0], ...history.slice(-20)]);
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

  // Filter out system message
  const userHistory = history.filter(msg => msg.role !== 'system');

  res.json({ history: userHistory });
});

// Clear chat history
router.delete('/history', authMiddleware, (req, res) => {
  const userId = req.user.id;
  chatHistories.delete(userId);
  res.json({ message: 'Chat history cleared' });
});

module.exports = router;
