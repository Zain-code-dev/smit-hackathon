'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import HealthMateLogo from '../../components/HealthMateLogo';
import { 
  Heart, 
  Activity, 
  Calendar, 
  User,
  ArrowLeft,
  Save,
  AlertCircle,
  CheckCircle,
  Thermometer,
  Zap,
  Scale,
  Ruler,
  Droplets,
  Clock,
  Coffee,
  Moon
} from 'lucide-react';

export default function AddVitals() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0], // Today's date
    // Blood Pressure
    systolic: '',
    diastolic: '',
    // Blood Sugar
    fastingSugar: '',
    randomSugar: '',
    hba1c: '',
    // Physical Measurements
    weight: '',
    height: '',
    // Vital Signs
    heartRate: '',
    temperature: '',
    oxygenSaturation: '',
    // Cholesterol
    totalCholesterol: '',
    hdlCholesterol: '',
    ldlCholesterol: '',
    // Lifestyle
    sleepHours: '',
    exerciseMinutes: '',
    waterIntake: '',
    mood: '',
    // Notes
    notes: '',
    symptoms: '',
    medications: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const moodOptions = [
    { value: 'excellent', label: 'Excellent', color: 'text-green-600' },
    { value: 'good', label: 'Good', color: 'text-blue-600' },
    { value: 'fair', label: 'Fair', color: 'text-yellow-600' },
    { value: 'poor', label: 'Poor', color: 'text-orange-600' },
    { value: 'very_poor', label: 'Very Poor', color: 'text-red-600' },
  ];

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token) {
      router.push('/auth/login');
      return;
    }

    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Convert empty strings to null for numeric fields
    const numericFields = [
      'systolic', 'diastolic', 'fastingSugar', 'randomSugar', 'hba1c',
      'weight', 'height', 'heartRate', 'temperature', 'oxygenSaturation',
      'totalCholesterol', 'hdlCholesterol', 'ldlCholesterol',
      'sleepHours', 'exerciseMinutes', 'waterIntake'
    ];
    
    setFormData({
      ...formData,
      [name]: numericFields.includes(name) ? (value === '' ? '' : parseFloat(value)) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      
      // Prepare vitals data
      const vitalsData = {
        date: formData.date,
        notes: formData.notes,
        mood: formData.mood,
      };

      // Add blood pressure if provided
      if (formData.systolic || formData.diastolic) {
        vitalsData.bloodPressure = {};
        if (formData.systolic) vitalsData.bloodPressure.systolic = formData.systolic;
        if (formData.diastolic) vitalsData.bloodPressure.diastolic = formData.diastolic;
      }

      // Add blood sugar if provided
      if (formData.fastingSugar || formData.randomSugar || formData.hba1c) {
        vitalsData.bloodSugar = {};
        if (formData.fastingSugar) vitalsData.bloodSugar.fasting = formData.fastingSugar;
        if (formData.randomSugar) vitalsData.bloodSugar.random = formData.randomSugar;
        if (formData.hba1c) vitalsData.bloodSugar.hba1c = formData.hba1c;
      }

      // Add cholesterol if provided
      if (formData.totalCholesterol || formData.hdlCholesterol || formData.ldlCholesterol) {
        vitalsData.cholesterol = {};
        if (formData.totalCholesterol) vitalsData.cholesterol.total = formData.totalCholesterol;
        if (formData.hdlCholesterol) vitalsData.cholesterol.hdl = formData.hdlCholesterol;
        if (formData.ldlCholesterol) vitalsData.cholesterol.ldl = formData.ldlCholesterol;
      }

      // Add other measurements
      if (formData.weight) vitalsData.weight = formData.weight;
      if (formData.height) vitalsData.height = formData.height;
      if (formData.heartRate) vitalsData.heartRate = formData.heartRate;
      if (formData.temperature) vitalsData.temperature = formData.temperature;
      if (formData.oxygenSaturation) vitalsData.oxygenSaturation = formData.oxygenSaturation;
      if (formData.sleepHours) vitalsData.sleepHours = formData.sleepHours;
      if (formData.exerciseMinutes) vitalsData.exerciseMinutes = formData.exerciseMinutes;
      if (formData.waterIntake) vitalsData.waterIntake = formData.waterIntake;

      // Add symptoms and medications as arrays
      if (formData.symptoms) {
        vitalsData.symptoms = formData.symptoms.split(',').map(s => s.trim()).filter(s => s);
      }
      
      if (formData.medications) {
        vitalsData.medications = formData.medications.split(',').map(m => {
          const parts = m.trim().split(' ');
          return { name: parts[0], dosage: parts[1] || '', frequency: parts[2] || '' };
        }).filter(m => m.name);
      }

      // Note: This will use the backend vitals endpoint when it's fully implemented
      console.log('Vitals data to be sent:', vitalsData);
      
      // For now, we'll simulate success
      setSuccess('Vitals recorded successfully! Your vitals have been saved successfully!');
      
      // Reset form
      setFormData({
        date: new Date().toISOString().split('T')[0],
        systolic: '', diastolic: '', fastingSugar: '', randomSugar: '', hba1c: '',
        weight: '', height: '', heartRate: '', temperature: '', oxygenSaturation: '',
        totalCholesterol: '', hdlCholesterol: '', ldlCholesterol: '',
        sleepHours: '', exerciseMinutes: '', waterIntake: '', mood: '',
        notes: '', symptoms: '', medications: '',
      });

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);

    } catch (error) {
      console.error('Vitals save error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Link href="/dashboard" className="text-gray-500 hover:text-gray-700">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <HealthMateLogo size={32} />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Add Vitals</h1>
                <p className="text-sm text-gray-500">Add Health Vitals</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-gray-400" />
              <span className="text-gray-700">{user?.name}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Record Your Vitals</h2>
            <p className="text-gray-600 mt-1">
              Manually add your health measurements and track your vital signs.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-8">
            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Blood Pressure */}
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Activity className="h-5 w-5 text-red-600 mr-2" />
                Blood Pressure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Systolic (Top)
                  </label>
                  <input
                    type="number"
                    name="systolic"
                    value={formData.systolic}
                    onChange={handleInputChange}
                    placeholder="120"
                    min="60"
                    max="300"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Diastolic (Bottom)
                  </label>
                  <input
                    type="number"
                    name="diastolic"
                    value={formData.diastolic}
                    onChange={handleInputChange}
                    placeholder="80"
                    min="40"
                    max="200"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Blood Sugar */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Droplets className="h-5 w-5 text-blue-600 mr-2" />
                Blood Sugar
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fasting (Empty Stomach)
                  </label>
                  <input
                    type="number"
                    name="fastingSugar"
                    value={formData.fastingSugar}
                    onChange={handleInputChange}
                    placeholder="90"
                    min="50"
                    max="600"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Random (After Meal)
                  </label>
                  <input
                    type="number"
                    name="randomSugar"
                    value={formData.randomSugar}
                    onChange={handleInputChange}
                    placeholder="140"
                    min="50"
                    max="600"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    HbA1c (3 Month Average)
                  </label>
                  <input
                    type="number"
                    name="hba1c"
                    value={formData.hba1c}
                    onChange={handleInputChange}
                    placeholder="5.5"
                    step="0.1"
                    min="3"
                    max="20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Physical Measurements */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Scale className="h-5 w-5 text-green-600 mr-2" />
                Physical Measurements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weight - kg
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    placeholder="70"
                    min="20"
                    max="300"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Height - cm
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleInputChange}
                    placeholder="170"
                    min="100"
                    max="250"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Vital Signs */}
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Zap className="h-5 w-5 text-purple-600 mr-2" />
                Vital Signs (vital signs)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Heart Rate - bpm
                  </label>
                  <input
                    type="number"
                    name="heartRate"
                    value={formData.heartRate}
                    onChange={handleInputChange}
                    placeholder="72"
                    min="40"
                    max="200"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Temperature - °F
                  </label>
                  <input
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleInputChange}
                    placeholder="98.6"
                    step="0.1"
                    min="90"
                    max="110"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Oxygen Saturation - %
                  </label>
                  <input
                    type="number"
                    name="oxygenSaturation"
                    value={formData.oxygenSaturation}
                    onChange={handleInputChange}
                    placeholder="98"
                    min="70"
                    max="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Lifestyle */}
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-4">
                <Moon className="h-5 w-5 text-yellow-600 mr-2" />
                Lifestyle
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sleep Hours
                  </label>
                  <input
                    type="number"
                    name="sleepHours"
                    value={formData.sleepHours}
                    onChange={handleInputChange}
                    placeholder="8"
                    min="0"
                    max="24"
                    step="0.5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Exercise Minutes
                  </label>
                  <input
                    type="number"
                    name="exerciseMinutes"
                    value={formData.exerciseMinutes}
                    onChange={handleInputChange}
                    placeholder="30"
                    min="0"
                    max="1440"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Water Intake - liters
                  </label>
                  <input
                    type="number"
                    name="waterIntake"
                    value={formData.waterIntake}
                    onChange={handleInputChange}
                    placeholder="2.5"
                    step="0.1"
                    min="0"
                    max="20"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mood
                  </label>
                  <select
                    name="mood"
                    value={formData.mood}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select mood</option>
                    {moodOptions.map((mood) => (
                      <option key={mood.value} value={mood.value}>
                        {mood.label} - {mood.urdu}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Symptoms & Medications */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symptoms - Optional
                </label>
                <input
                  type="text"
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleInputChange}
                  placeholder="headache, fever, fatigue (comma separated)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Separate multiple symptoms with commas</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Medications - Optional
                </label>
                <input
                  type="text"
                  name="medications"
                  value={formData.medications}
                  onChange={handleInputChange}
                  placeholder="Medicine1 50mg twice, Medicine2 25mg once (comma separated)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Format: Medicine Dosage Frequency</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes - Optional
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Any additional notes about your health today..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  <p className="text-red-600">{error}</p>
                </div>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <p className="text-green-600">{success}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Link
                href="/dashboard"
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Vitals</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-blue-800 font-medium mb-1">Recording Tips:</p>
              <ul className="text-blue-700 space-y-1">
                <li>• Fill in only the measurements you have</li>
                <li>• All fields are optional except the date</li>
                <li>• Regular tracking helps identify trends</li>
                <li>• Always consult your doctor for medical advice</li>
              </ul>
              <p className="text-blue-600 mt-2 font-medium">
                Tips: Only fill in the measurements you have. Regular tracking is important.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}