# BetrFood Frontend

React-based frontend for BetrFood nutrition platform.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file in the `frontend/` directory:
```env
REACT_APP_API_URL=http://localhost:5000
PORT=3000
```

Copy from `.env.example`:
```bash
cp .env.example .env
```

### 3. Start the Development Server

```bash
npm start
```

The app will open at: `http://localhost:3000`

## 🏗️ Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Login.js        # Login page
│   │   ├── Register.js     # Registration page
│   │   ├── Dashboard.js    # Main dashboard
│   │   ├── Chat.js         # AI chat interface
│   │   ├── Nutrition.js    # Nutrition tracker
│   │   ├── Community.js    # Community forum
│   │   └── Navbar.js       # Navigation bar
│   ├── App.js              # Main app component
│   ├── App.css             # Global styles
│   ├── index.js            # Entry point
│   ├── index.css           # Base styles
│   └── config.js           # Configuration
├── .env                    # Environment variables (create this)
├── .env.example            # Example environment file
├── package.json            # Dependencies
└── README.md               # This file
```

## 🎨 Features

### Authentication
- User registration with health profile
- Secure login with JWT
- Session persistence

### AI Chat
- Real-time AI nutrition advice
- Conversation history
- Context-aware responses
- Dietary restriction awareness

### Nutrition Tracking
- Daily calorie and macro tracking
- Food search functionality
- Custom food logging
- Visual progress bars
- Meal categorization

### Community
- Discussion forum
- Category-based topics
- Upvote/downvote system
- Threaded comments
- User-generated content

### Dashboard
- Quick access to all features
- User profile summary
- Goals and restrictions display

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `REACT_APP_API_URL` | Backend API URL | No (default: http://localhost:5432) |
| `PORT` | Frontend dev server port | No (default: 3000) |

**Note:** In development, the app uses a proxy to the backend API (configured in `package.json`).

## 📦 Available Scripts

### `npm start`
Runs the app in development mode.
Open http://localhost:3000 to view it in the browser.

### `npm run build`
Builds the app for production to the `build` folder.
The build is optimized and ready to deploy.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run eject`
**Note: this is a one-way operation!**
Ejects from Create React App for full configuration control.

## 🎨 Styling

The app uses custom CSS with CSS variables for theming:

```css
--primary-color: #667eea
--secondary-color: #764ba2
--success-color: #10b981
--danger-color: #ef4444
--warning-color: #f59e0b
```

Modify these in `src/index.css` to customize the theme.

## 🔗 API Integration

The frontend communicates with the backend API using Axios.

**Development:** Uses proxy configuration (see `package.json`)
**Production:** Uses `REACT_APP_API_URL` environment variable

Example API call:
```javascript
import axios from 'axios';

const response = await axios.post('/api/auth/login', {
  email: 'user@example.com',
  password: 'password123'
}, {
  headers: { Authorization: `Bearer ${token}` }
});
```

## 🚀 Building for Production

1. Build the frontend:
   ```bash
   npm run build
   ```

2. The `build/` folder contains optimized static files

3. Deploy to:
   - Netlify
   - Vercel
   - AWS S3 + CloudFront
   - Any static hosting service

4. Configure environment variables in your hosting platform

## 🧪 Testing

To test the frontend without the backend:
- Mock API responses in component state
- Use tools like MSW (Mock Service Worker)
- Create a mock backend with json-server

## 📱 Responsive Design

The app is responsive and works on:
- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768+)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667+)

## 🐛 Troubleshooting

**API calls failing:**
- Check backend is running on port 5000
- Verify `proxy` in package.json is correct
- Check browser console for CORS errors

**Authentication issues:**
- Clear localStorage: `localStorage.clear()`
- Check token expiration
- Verify backend JWT_SECRET matches

**Build errors:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear cache: `npm cache clean --force`

## 📝 License

MIT License - see LICENSE file for details
