import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import './Nutrition.css';

function Nutrition({ user, token, onLogout }) {
  const [logs, setLogs] = useState([]);
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLog, setNewLog] = useState({
    foodName: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    serving: '',
    mealType: 'breakfast'
  });

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const response = await axios.get('/api/nutrition/logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLogs(response.data.logs);
      setTotals(response.data.totals);
    } catch (error) {
      console.error('Failed to load logs:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(`/api/nutrition/search?query=${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSearchResults(response.data.foods);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  const selectFood = (food) => {
    setNewLog({
      ...newLog,
      foodName: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      serving: food.serving
    });
    setShowAddForm(true);
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/nutrition/log', newLog, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setNewLog({
        foodName: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        serving: '',
        mealType: 'breakfast'
      });
      setShowAddForm(false);
      loadLogs();
    } catch (error) {
      console.error('Failed to log meal:', error);
    }
  };

  const deleteLog = async (id) => {
    try {
      await axios.delete(`/api/nutrition/logs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadLogs();
    } catch (error) {
      console.error('Failed to delete log:', error);
    }
  };

  const calorieGoal = 2000; // Could be personalized
  const proteinGoal = 150;
  const carbsGoal = 225;
  const fatGoal = 65;

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="container">
        <h1 style={{ color: 'white', marginBottom: '30px' }}>Nutrition Tracker</h1>

        <div className="nutrition-grid">
          <div className="card">
            <h2>Today's Progress</h2>
            <div className="macros-grid">
              <div className="macro-card">
                <div className="macro-label">Calories</div>
                <div className="macro-value">{totals.calories}</div>
                <div className="macro-goal">/ {calorieGoal} kcal</div>
                <div className="macro-bar">
                  <div
                    className="macro-progress calories"
                    style={{ width: `${Math.min((totals.calories / calorieGoal) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="macro-card">
                <div className="macro-label">Protein</div>
                <div className="macro-value">{totals.protein}g</div>
                <div className="macro-goal">/ {proteinGoal}g</div>
                <div className="macro-bar">
                  <div
                    className="macro-progress protein"
                    style={{ width: `${Math.min((totals.protein / proteinGoal) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="macro-card">
                <div className="macro-label">Carbs</div>
                <div className="macro-value">{totals.carbs}g</div>
                <div className="macro-goal">/ {carbsGoal}g</div>
                <div className="macro-bar">
                  <div
                    className="macro-progress carbs"
                    style={{ width: `${Math.min((totals.carbs / carbsGoal) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="macro-card">
                <div className="macro-label">Fat</div>
                <div className="macro-value">{totals.fat}g</div>
                <div className="macro-goal">/ {fatGoal}g</div>
                <div className="macro-bar">
                  <div
                    className="macro-progress fat"
                    style={{ width: `${Math.min((totals.fat / fatGoal) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Add Food</h2>
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for food..."
                className="search-input"
              />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>

            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map(food => (
                  <div key={food.id} className="search-result-item" onClick={() => selectFood(food)}>
                    <div className="food-name">{food.name}</div>
                    <div className="food-info">
                      {food.calories} cal | {food.protein}g protein | {food.serving}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn btn-secondary"
              style={{ marginTop: '10px', width: '100%' }}
            >
              {showAddForm ? 'Cancel' : 'Add Custom Food'}
            </button>

            {showAddForm && (
              <form onSubmit={handleLogSubmit} className="add-food-form">
                <div className="form-group">
                  <label>Food Name</label>
                  <input
                    type="text"
                    value={newLog.foodName}
                    onChange={(e) => setNewLog({ ...newLog, foodName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Calories</label>
                    <input
                      type="number"
                      value={newLog.calories}
                      onChange={(e) => setNewLog({ ...newLog, calories: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Protein (g)</label>
                    <input
                      type="number"
                      value={newLog.protein}
                      onChange={(e) => setNewLog({ ...newLog, protein: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Carbs (g)</label>
                    <input
                      type="number"
                      value={newLog.carbs}
                      onChange={(e) => setNewLog({ ...newLog, carbs: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Fat (g)</label>
                    <input
                      type="number"
                      value={newLog.fat}
                      onChange={(e) => setNewLog({ ...newLog, fat: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Serving</label>
                  <input
                    type="text"
                    value={newLog.serving}
                    onChange={(e) => setNewLog({ ...newLog, serving: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Meal Type</label>
                  <select
                    value={newLog.mealType}
                    onChange={(e) => setNewLog({ ...newLog, mealType: e.target.value })}
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Log Food
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="card">
          <h2>Today's Meals</h2>
          {logs.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '20px' }}>
              No meals logged today. Start tracking your nutrition!
            </p>
          ) : (
            <div className="meals-list">
              {logs.map(log => (
                <div key={log.id} className="meal-item">
                  <div className="meal-info">
                    <div className="meal-name">{log.foodName}</div>
                    <div className="meal-details">
                      <span className="meal-type">{log.mealType}</span>
                      <span>{log.calories} cal</span>
                      <span>{log.protein}g protein</span>
                      <span>{log.carbs}g carbs</span>
                      <span>{log.fat}g fat</span>
                      <span>{log.serving}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteLog(log.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Nutrition;
