# BetrFood Backend API

Express.js backend API for BetrFood nutrition platform.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the `backend/` directory:
```env
PORT=5432
JWT_SECRET=your_secure_secret_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

Copy from `.env.example`:
```bash
cp .env.example .env
# Then edit .env with your actual values
```

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The API will be available at: `http://localhost:5432`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Chat
- `POST /api/chat/message` - Send message to AI (requires auth)
- `GET /api/chat/history` - Get chat history (requires auth)
- `DELETE /api/chat/history` - Clear chat history (requires auth)

### Nutrition
- `GET /api/nutrition/search?query=food` - Search foods (requires auth)
- `POST /api/nutrition/log` - Log a meal (requires auth)
- `GET /api/nutrition/logs` - Get nutrition logs (requires auth)
- `DELETE /api/nutrition/logs/:id` - Delete a log (requires auth)

### Community
- `GET /api/community/posts` - Get all posts
- `POST /api/community/posts` - Create new post (requires auth)
- `GET /api/community/posts/:id` - Get post details
- `POST /api/community/posts/:id/vote` - Vote on post (requires auth)
- `POST /api/community/posts/:id/comments` - Add comment (requires auth)
- `GET /api/community/categories` - Get categories

### Health Check
- `GET /api/health` - Check API status

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

**To access protected endpoints:**
1. Register or login to get a token
2. Include the token in the Authorization header:
   ```
   Authorization: Bearer your_token_here
   ```

## 🏗️ Project Structure

```
backend/
├── server.js           # Main server file
├── middleware/
│   └── auth.js        # JWT authentication middleware
├── routes/
│   ├── auth.js        # Authentication routes
│   ├── chat.js        # AI chat routes
│   ├── nutrition.js   # Nutrition tracking routes
│   └── community.js   # Community forum routes
├── .env               # Environment variables (create this)
├── .env.example       # Example environment file
├── package.json       # Dependencies
└── README.md          # This file
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Port for the server | No (default: 5432) |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `OPENAI_API_KEY` | OpenAI API key for AI chat | Yes |
| `NODE_ENV` | Environment (development/production) | No |

## 🗄️ Data Storage

**Current (Demo):** In-memory storage
- Data resets when server restarts
- Suitable for prototyping and demos

**Future (Production):**
- PostgreSQL for user data and profiles
- MongoDB for chat history and recipes
- Redis for caching and sessions

## 🧪 Testing the API

**Using curl:**
```bash
# Health check
curl http://localhost:5432/api/health

# Register
curl -X POST http://localhost:5432/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'

# Login
curl -X POST http://localhost:5432/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

**Using Postman:**
1. Import the endpoints listed above
2. Set the base URL to `http://localhost:5432`
3. For protected routes, add Authorization header with Bearer token

## 🚨 Error Handling

The API returns errors in JSON format:
```json
{
  "error": "Error message here",
  "details": "Additional details if available"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## 📝 License

MIT License - see LICENSE file for details
