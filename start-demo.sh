#!/bin/bash

echo "🚀 Starting BetrFood Demo Setup..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 20.x or higher."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "⚠️  IMPORTANT: Edit .env file and add your OpenAI API key!"
    echo ""
fi

# Install backend dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
    echo "✅ Backend dependencies installed"
    echo ""
fi

# Install frontend dependencies if needed
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
    echo "✅ Frontend dependencies installed"
    echo ""
fi

echo "🎬 Setup complete! Ready to start demo."
echo ""
echo "To start the application, run these commands in separate terminals:"
echo ""
echo "Terminal 1 (Backend):"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  npm run client"
echo ""
echo "Or run both together:"
echo "  npm run dev-all"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "📖 See DEMO_GUIDE.md for detailed demo instructions"
echo ""
