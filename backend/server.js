const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const path = require('path');

// Load environment variables from backend/.env
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5432;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const nutritionRoutes = require('./routes/nutrition');
const communityRoutes = require('./routes/community');

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/community', communityRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'BetrFood API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 BetrFood server running on port ${PORT}`);
});
