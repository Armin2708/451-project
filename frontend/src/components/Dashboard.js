import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container">
        <h1 className="dashboard-title">Welcome back, {user.name}!</h1>

        <div className="dashboard-grid">
          <Link to="/chat" className="dashboard-card">
            <div className="card-icon">💬</div>
            <h2>AI Nutrition Chat</h2>
            <p>Get personalized nutrition advice from our AI assistant</p>
          </Link>

          <Link to="/nutrition" className="dashboard-card">
            <div className="card-icon">📊</div>
            <h2>Nutrition Tracker</h2>
            <p>Track your daily meals and nutrition goals</p>
          </Link>

          <Link to="/community" className="dashboard-card">
            <div className="card-icon">👥</div>
            <h2>Community</h2>
            <p>Connect with others on their clean eating journey</p>
          </Link>

          <div className="dashboard-card">
            <div className="card-icon">🎯</div>
            <h2>Your Goals</h2>
            <p>
              {user.goals && user.goals.length > 0
                ? user.goals.join(', ')
                : 'No goals set yet'}
            </p>
          </div>

          {user.dietaryRestrictions && user.dietaryRestrictions.length > 0 && (
            <div className="dashboard-card">
              <div className="card-icon">🥗</div>
              <h2>Dietary Restrictions</h2>
              <p>{user.dietaryRestrictions.join(', ')}</p>
            </div>
          )}

          {user.allergies && user.allergies.length > 0 && (
            <div className="dashboard-card">
              <div className="card-icon">⚠️</div>
              <h2>Allergies</h2>
              <p>{user.allergies.join(', ')}</p>
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: '30px' }}>
          <h2>About BetrFood</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            BetrFood is your AI-powered companion for clean, sustainable, and nutritious eating.
            We help you make informed food choices that align with your health goals while being
            mindful of environmental impact. Get started by chatting with our AI nutritionist,
            tracking your meals, or joining our community!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
