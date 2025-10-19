'use client';

import { useState, useEffect } from 'react';
import { 
  Activity, 
  Utensils, 
  Moon, 
  Droplets, 
  Target, 
  Plus, 
  Minus,
  Clock,
  Zap,
  TrendingUp,
  Calendar,
  Award,
  Coffee,
  Apple,
  Dumbbell
} from 'lucide-react';

export default function LifestyleTracking() {
  const [todayData, setTodayData] = useState({
    water: 0,
    steps: 0,
    calories: 0,
    sleep: 0,
    exercise: 0
  });
  
  const [meals, setMeals] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [goals, setGoals] = useState({
    water: 8, // glasses
    steps: 10000,
    calories: 2000,
    sleep: 8, // hours
    exercise: 30 // minutes
  });

  const [showAddMeal, setShowAddMeal] = useState(false);
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [newMeal, setNewMeal] = useState({
    name: '',
    calories: '',
    type: 'breakfast',
    time: ''
  });
  const [newExercise, setNewExercise] = useState({
    name: '',
    duration: '',
    calories: '',
    type: 'cardio'
  });

  const mealTypes = [
    { value: 'breakfast', label: 'Breakfast / ناشتہ', icon: Coffee },
    { value: 'lunch', label: 'Lunch / دوپہر کا کھانا', icon: Utensils },
    { value: 'dinner', label: 'Dinner / رات کا کھانا', icon: Utensils },
    { value: 'snack', label: 'Snack / اسنیک', icon: Apple }
  ];

  const exerciseTypes = [
    { value: 'cardio', label: 'Cardio / کارڈیو', icon: Activity },
    { value: 'strength', label: 'Strength / طاقت', icon: Dumbbell },
    { value: 'yoga', label: 'Yoga / یوگا', icon: Activity },
    { value: 'walking', label: 'Walking / چہل قدمی', icon: Activity },
    { value: 'swimming', label: 'Swimming / تیراکی', icon: Activity },
    { value: 'cycling', label: 'Cycling / سائیکلنگ', icon: Activity }
  ];

  // Load data from localStorage
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const savedData = localStorage.getItem(`lifestyle-${today}`);
    const savedMeals = localStorage.getItem(`meals-${today}`);
    const savedExercises = localStorage.getItem(`exercises-${today}`);
    const savedGoals = localStorage.getItem('lifestyle-goals');

    if (savedData) setTodayData(JSON.parse(savedData));
    if (savedMeals) setMeals(JSON.parse(savedMeals));
    if (savedExercises) setExercises(JSON.parse(savedExercises));
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  // Save data to localStorage
  const saveData = (data, type) => {
    const today = new Date().toISOString().split('T')[0];
    
    switch (type) {
      case 'lifestyle':
        localStorage.setItem(`lifestyle-${today}`, JSON.stringify(data));
        break;
      case 'meals':
        localStorage.setItem(`meals-${today}`, JSON.stringify(data));
        break;
      case 'exercises':
        localStorage.setItem(`exercises-${today}`, JSON.stringify(data));
        break;
      case 'goals':
        localStorage.setItem('lifestyle-goals', JSON.stringify(data));
        break;
    }
  };

  // Water tracking
  const updateWater = (change) => {
    const newWater = Math.max(0, todayData.water + change);
    const updatedData = { ...todayData, water: newWater };
    setTodayData(updatedData);
    saveData(updatedData, 'lifestyle');
  };

  // Sleep tracking
  const updateSleep = (hours) => {
    const updatedData = { ...todayData, sleep: hours };
    setTodayData(updatedData);
    saveData(updatedData, 'lifestyle');
  };

  // Add meal
  const addMeal = () => {
    const meal = {
      ...newMeal,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    
    const updatedMeals = [...meals, meal];
    setMeals(updatedMeals);
    saveData(updatedMeals, 'meals');

    // Update calories
    const totalCalories = updatedMeals.reduce((sum, m) => sum + parseInt(m.calories || 0), 0);
    const updatedData = { ...todayData, calories: totalCalories };
    setTodayData(updatedData);
    saveData(updatedData, 'lifestyle');

    setNewMeal({ name: '', calories: '', type: 'breakfast', time: '' });
    setShowAddMeal(false);
  };

  // Add exercise
  const addExercise = () => {
    const exercise = {
      ...newExercise,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    
    const updatedExercises = [...exercises, exercise];
    setExercises(updatedExercises);
    saveData(updatedExercises, 'exercises');

    // Update exercise time
    const totalExercise = updatedExercises.reduce((sum, e) => sum + parseInt(e.duration || 0), 0);
    const updatedData = { ...todayData, exercise: totalExercise };
    setTodayData(updatedData);
    saveData(updatedData, 'lifestyle');

    setNewExercise({ name: '', duration: '', calories: '', type: 'cardio' });
    setShowAddExercise(false);
  };

  // Calculate progress percentage
  const getProgress = (current, goal) => {
    return Math.min(100, (current / goal) * 100);
  };

  // Get progress color
  const getProgressColor = (percentage) => {
    if (percentage >= 100) return 'text-green-600 bg-green-600';
    if (percentage >= 75) return 'text-blue-600 bg-blue-600';
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-600';
    return 'text-red-600 bg-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-green-100 rounded-lg">
          <Activity className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Lifestyle Tracking</h2>
          <p className="text-gray-600">طرز زندگی کی ٹریکنگ</p>
        </div>
      </div>

      {/* Daily Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Water Intake */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Droplets className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900">Water</span>
            </div>
            <span className="text-sm text-gray-600">پانی</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-600">{todayData.water}</span>
              <span className="text-sm text-gray-600">/ {goals.water} glasses</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress(todayData.water, goals.water)}%` }}
              ></div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateWater(-1)}
                className="p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                onClick={() => updateWater(1)}
                className="p-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Calories */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-orange-600" />
              <span className="font-semibold text-gray-900">Calories</span>
            </div>
            <span className="text-sm text-gray-600">کیلوریز</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-orange-600">{todayData.calories}</span>
              <span className="text-sm text-gray-600">/ {goals.calories}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress(todayData.calories, goals.calories)}%` }}
              ></div>
            </div>
            
            <button
              onClick={() => setShowAddMeal(true)}
              className="w-full text-sm bg-orange-100 text-orange-600 py-2 rounded-lg hover:bg-orange-200 transition-colors"
            >
              Add Meal
            </button>
          </div>
        </div>

        {/* Exercise */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Activity className="h-6 w-6 text-green-600" />
              <span className="font-semibold text-gray-900">Exercise</span>
            </div>
            <span className="text-sm text-gray-600">ورزش</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-green-600">{todayData.exercise}</span>
              <span className="text-sm text-gray-600">/ {goals.exercise} min</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress(todayData.exercise, goals.exercise)}%` }}
              ></div>
            </div>
            
            <button
              onClick={() => setShowAddExercise(true)}
              className="w-full text-sm bg-green-100 text-green-600 py-2 rounded-lg hover:bg-green-200 transition-colors"
            >
              Add Exercise
            </button>
          </div>
        </div>

        {/* Sleep */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Moon className="h-6 w-6 text-purple-600" />
              <span className="font-semibold text-gray-900">Sleep</span>
            </div>
            <span className="text-sm text-gray-600">نیند</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-purple-600">{todayData.sleep}</span>
              <span className="text-sm text-gray-600">/ {goals.sleep} hrs</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress(todayData.sleep, goals.sleep)}%` }}
              ></div>
            </div>
            
            <input
              type="number"
              max="24"
              min="0"
              step="0.5"
              value={todayData.sleep}
              onChange={(e) => updateSleep(parseFloat(e.target.value) || 0)}
              className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500"
              placeholder="Hours slept"
            />
          </div>
        </div>
      </div>

      {/* Today's Meals */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Utensils className="h-6 w-6 text-orange-600" />
            <h3 className="text-xl font-bold text-gray-900">Today&apos;s Meals</h3>
            <span className="text-gray-600">آج کا کھانا</span>
          </div>
          <button
            onClick={() => setShowAddMeal(true)}
            className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add Meal</span>
          </button>
        </div>

        {meals.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Utensils className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No meals logged today</p>
            <p className="text-sm">آج کوئی کھانا درج نہیں</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meals.map((meal) => {
              const mealType = mealTypes.find(t => t.value === meal.type);
              const IconComponent = mealType?.icon || Utensils;
              
              return (
                <div key={meal.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="h-5 w-5 text-orange-600" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{meal.name}</h4>
                        <p className="text-sm text-gray-600">{mealType?.label}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">{meal.calories}</div>
                      <div className="text-xs text-gray-500">calories</div>
                    </div>
                  </div>
                  {meal.time && (
                    <div className="mt-2 text-xs text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {meal.time}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Today's Exercises */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Activity className="h-6 w-6 text-green-600" />
            <h3 className="text-xl font-bold text-gray-900">Today&apos;s Exercise</h3>
            <span className="text-gray-600">آج کی ورزش</span>
          </div>
          <button
            onClick={() => setShowAddExercise(true)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add Exercise</span>
          </button>
        </div>

        {exercises.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Activity className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No exercises logged today</p>
            <p className="text-sm">آج کوئی ورزش درج نہیں</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exercises.map((exercise) => {
              const exerciseType = exerciseTypes.find(t => t.value === exercise.type);
              const IconComponent = exerciseType?.icon || Activity;
              
              return (
                <div key={exercise.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="h-5 w-5 text-green-600" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                        <p className="text-sm text-gray-600">{exerciseType?.label}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">{exercise.duration}</div>
                      <div className="text-xs text-gray-500">minutes</div>
                      {exercise.calories && (
                        <div className="text-sm text-gray-600">{exercise.calories} cal</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Meal Modal */}
      {showAddMeal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add Meal</h3>
              <button
                onClick={() => setShowAddMeal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meal Name / کھانے کا نام
                </label>
                <input
                  type="text"
                  value={newMeal.name}
                  onChange={(e) => setNewMeal(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="What did you eat?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meal Type / کھانے کی قسم
                </label>
                <select
                  value={newMeal.type}
                  onChange={(e) => setNewMeal(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                >
                  {mealTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calories / کیلوریز
                </label>
                <input
                  type="number"
                  value={newMeal.calories}
                  onChange={(e) => setNewMeal(prev => ({ ...prev, calories: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Estimated calories"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time (Optional) / وقت
                </label>
                <input
                  type="time"
                  value={newMeal.time}
                  onChange={(e) => setNewMeal(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={addMeal}
                  disabled={!newMeal.name || !newMeal.calories}
                  className="flex-1 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add Meal
                </button>
                <button
                  onClick={() => setShowAddMeal(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Exercise Modal */}
      {showAddExercise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add Exercise</h3>
              <button
                onClick={() => setShowAddExercise(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exercise Name / ورزش کا نام
                </label>
                <input
                  type="text"
                  value={newExercise.name}
                  onChange={(e) => setNewExercise(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="What exercise did you do?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exercise Type / ورزش کی قسم
                </label>
                <select
                  value={newExercise.type}
                  onChange={(e) => setNewExercise(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  {exerciseTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (minutes) / مدت
                </label>
                <input
                  type="number"
                  value={newExercise.duration}
                  onChange={(e) => setNewExercise(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="How long did you exercise?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calories Burned (Optional) / جلنے والی کیلوریز
                </label>
                <input
                  type="number"
                  value={newExercise.calories}
                  onChange={(e) => setNewExercise(prev => ({ ...prev, calories: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Estimated calories burned"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={addExercise}
                  disabled={!newExercise.name || !newExercise.duration}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add Exercise
                </button>
                <button
                  onClick={() => setShowAddExercise(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}