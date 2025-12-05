# BetrFood - AI-Powered Nutrition Companion

**Phase 4 Prototype Demo**

BetrFood is an AI-powered nutrition companion platform that helps users make clean, sustainable, and nutritious food choices through personalized guidance, real-time tracking, and community support.

## 🌟 Features

### ✅ Implemented Features

1. **AI-Powered Nutrition Chatbot**
   - GPT-4 integration for personalized nutrition advice
   - Natural language understanding for food queries
   - Context-aware conversation history
   - Clean eating and sustainability focus

2. **User Authentication & Profiles**
   - Secure registration and login (JWT-based)
   - User profiles with health goals, dietary restrictions, and allergies
   - Persistent user sessions

3. **Nutrition Tracking Dashboard**
   - Daily calorie and macro tracking (protein, carbs, fat)
   - Food search functionality
   - Custom food logging
   - Real-time progress visualization
   - Meal history by type (breakfast, lunch, dinner, snack)

4. **Community Discussion Platform**
   - Reddit-style forum with topic-based discussions
   - Multiple categories (Vegan Recipes, Clean Eating Tips, Meal Prep, etc.)
   - Upvote/downvote system
   - Threaded comments
   - User-generated content

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- OpenAI API key (get one at https://platform.openai.com)

### Installation

1. **Clone the repository**
   ```bash
   cd 342Assignment5
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**

   Edit the `.env` file in the root directory:
   ```env
   PORT=5000
   JWT_SECRET=your_secure_jwt_secret_here
   OPENAI_API_KEY=your_openai_api_key_here
   NODE_ENV=development
   ```

   **IMPORTANT:** Replace `your_openai_api_key_here` with your actual OpenAI API key.

5. **Start the application**

   **Option 1: Start both servers separately**

   Terminal 1 (Backend):
   ```bash
   npm run dev
   ```

   Terminal 2 (Frontend):
   ```bash
   npm run client
   ```

   **Option 2: Start both servers concurrently**
   ```bash
   npm run dev-all
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. **Build and run**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Using Docker

1. **Build the image**
   ```bash
   docker build -t betrfood .
   ```

2. **Run the container**
   ```bash
   docker run -p 5000:5000 -p 3000:3000 \
     -e OPENAI_API_KEY=your_key_here \
     -e JWT_SECRET=your_secret_here \
     betrfood
   ```

## 📖 Usage Guide

### Getting Started

1. **Register an Account**
   - Navigate to http://localhost:3000
   - Click "Register here"
   - Fill in your details including:
     - Name and email
     - Health goals (e.g., "weight loss, muscle gain")
     - Dietary restrictions (e.g., "vegan, gluten-free")
     - Allergies (e.g., "peanuts, shellfish")

2. **Explore the Dashboard**
   - After login, you'll see the main dashboard
   - Quick access to all features
   - View your health goals and restrictions

### Using the AI Chat

1. Navigate to the **Chat** page
2. Ask questions like:
   - "What should I eat for breakfast?"
   - "Is brown rice good for weight loss?"
   - "Give me a high-protein meal plan"
   - "What are the best sources of omega-3?"
3. The AI will provide personalized advice based on your profile

### Tracking Nutrition

1. Go to the **Nutrition** page
2. **Search for foods:**
   - Enter food name in search box
   - Click on a food to auto-fill nutrition info
3. **Log custom foods:**
   - Click "Add Custom Food"
   - Enter nutritional details
   - Select meal type (breakfast/lunch/dinner/snack)
   - Click "Log Food"
4. **View progress:**
   - See daily totals for calories and macros
   - Visual progress bars show % of daily goals
   - Review all logged meals in the history

### Community Engagement

1. Visit the **Community** page
2. **Browse posts:**
   - Filter by category
   - Click on a post to view details
3. **Create a post:**
   - Click "+ New Post"
   - Enter title, select category, write content
   - Click "Post"
4. **Engage with posts:**
   - Upvote/downvote posts
   - Add comments
   - Join discussions

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 18.2.0
- React Router for navigation
- Axios for API calls
- CSS3 with custom styling

**Backend:**
- Node.js 20.x
- Express.js 4.18.2
- JWT authentication
- OpenAI API integration

**Storage:**
- In-memory data storage (for demo purposes)
- Production version would use PostgreSQL + MongoDB

### Project Structure

```
342Assignment5/
├── backend/
│   ├── server.js              # Express server
│   ├── middleware/
│   │   └── auth.js           # JWT authentication
│   └── routes/
│       ├── auth.js           # Registration & login
│       ├── chat.js           # AI chatbot endpoints
│       ├── nutrition.js      # Nutrition tracking
│       └── community.js      # Community forum
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Dashboard.js
│       │   ├── Chat.js
│       │   ├── Nutrition.js
│       │   ├── Community.js
│       │   └── Navbar.js
│       ├── App.js
│       └── index.js
├── .env                       # Environment variables
├── package.json
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Chat
- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/history` - Clear chat history

### Nutrition
- `GET /api/nutrition/search?query=food` - Search foods
- `POST /api/nutrition/log` - Log a meal
- `GET /api/nutrition/logs` - Get nutrition logs
- `DELETE /api/nutrition/logs/:id` - Delete a log

### Community
- `GET /api/community/posts` - Get all posts
- `POST /api/community/posts` - Create new post
- `GET /api/community/posts/:id` - Get post details
- `POST /api/community/posts/:id/vote` - Vote on post
- `POST /api/community/posts/:id/comments` - Add comment
- `GET /api/community/categories` - Get categories

## 🎬 Demo Scenarios

### Scenario 1: New User Onboarding
1. Register with goals: "weight loss, clean eating"
2. Set dietary restriction: "vegan"
3. Explore dashboard
4. Chat with AI: "Give me a vegan breakfast idea"

### Scenario 2: Daily Tracking
1. Log breakfast: Search "oatmeal"
2. Log custom lunch
3. View macro progress
4. Chat with AI about dinner ideas

### Scenario 3: Community Engagement
1. Browse community posts
2. Read a recipe post
3. Upvote and comment
4. Create your own success story post

## 📊 Performance Metrics (Phase 4 Requirements)

### Quantitative Metrics
- **Response Time:** AI chat responses average 2-3 seconds
- **UI Responsiveness:** Page load < 1 second
- **Data Persistence:** Session management via JWT (7-day expiry)

### Qualitative Metrics
- **User Experience:** Intuitive navigation with clear visual hierarchy
- **AI Accuracy:** GPT-4 provides science-based nutrition advice
- **Feature Completeness:** All core features functional for demo

## 🚧 Known Limitations (Demo Version)

1. **Data Storage:** Currently uses in-memory storage. Data resets on server restart.
   - Production version will use PostgreSQL + MongoDB
2. **OpenAI API:** Requires valid API key and has rate limits
3. **Food Database:** Uses mock data. Production will integrate USDA FoodData Central API
4. **Image Upload:** Not implemented in prototype (stretch goal)
5. **Mobile App:** Web-only prototype (React Native planned for future)

## 🔐 Security Notes

- **JWT Secret:** Change the default JWT_SECRET in production
- **API Keys:** Never commit API keys to version control
- **HTTPS:** Use HTTPS in production deployment
- **Input Validation:** Basic validation implemented; enhance for production
- **Rate Limiting:** Not implemented in demo; required for production

## 🌱 Future Enhancements

1. **Database Integration**
   - PostgreSQL for user data
   - MongoDB for chat history
   - Redis for caching

2. **Advanced AI Features**
   - Meal plan generator (7-day plans)
   - Food image recognition
   - Personalized recipe recommendations

3. **Social Features**
   - User profiles with avatars
   - Friend connections
   - Meal sharing

4. **Health Integrations**
   - Fitness tracker sync (Fitbit, Apple Health)
   - Grocery list builder
   - Restaurant recommendations

## 📝 License

This project is for academic purposes as part of CECS 451

## 👥 Support

For issues or questions:
- Check the console logs for error messages
- Ensure OpenAI API key is correctly configured
- Verify all dependencies are installed

---

**Built with ❤️ for clean, sustainable eating**
