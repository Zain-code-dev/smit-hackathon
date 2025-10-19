'use client';

import { useState, useEffect } from 'react';
import { 
  Heart, 
  Activity, 
  Scale, 
  Thermometer, 
  TrendingUp, 
  TrendingDown,
  Calculator,
  Target,
  Clock,
  Droplets,
  Zap,
  AlertCircle
} from 'lucide-react';

export default function HealthMetrics({ user }) {
  const [bmiData, setBmiData] = useState({ height: '', weight: '', bmi: null, category: '' });
  const [vitals, setVitals] = useState({
    bloodPressure: { systolic: '', diastolic: '' },
    heartRate: '',
    temperature: '',
    bloodSugar: '',
    oxygenLevel: ''
  });
  const [recentReadings, setRecentReadings] = useState([]);

  // BMI Calculator
  const calculateBMI = () => {
    const { height, weight } = bmiData;
    if (height && weight) {
      const heightInMeters = height / 100;
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      let category = '';
      
      if (bmi < 18.5) category = 'Underweight / کم وزن';
      else if (bmi < 25) category = 'Normal / نارمل';
      else if (bmi < 30) category = 'Overweight / زیادہ وزن';
      else category = 'Obese / موٹاپا';

      setBmiData(prev => ({ ...prev, bmi, category }));
    }
  };

  // Vital Signs Input
  const handleVitalChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setVitals(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setVitals(prev => ({ ...prev, [field]: value }));
    }
  };

  // Save Vital Reading
  const saveVitals = async () => {
    const reading = {
      ...vitals,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    
    setRecentReadings(prev => [reading, ...prev.slice(0, 4)]);
    
    // Reset form
    setVitals({
      bloodPressure: { systolic: '', diastolic: '' },
      heartRate: '',
      temperature: '',
      bloodSugar: '',
      oxygenLevel: ''
    });
  };

  // Get Status Color
  const getStatusColor = (value, type) => {
    switch (type) {
      case 'bp':
        const systolic = parseInt(value.systolic);
        if (systolic < 120) return 'text-green-600';
        if (systolic < 140) return 'text-yellow-600';
        return 'text-red-600';
      case 'hr':
        const hr = parseInt(value);
        if (hr >= 60 && hr <= 100) return 'text-green-600';
        return 'text-yellow-600';
      case 'temp':
        const temp = parseFloat(value);
        if (temp >= 36.1 && temp <= 37.2) return 'text-green-600';
        return 'text-yellow-600';
      case 'sugar':
        const sugar = parseInt(value);
        if (sugar >= 70 && sugar <= 140) return 'text-green-600';
        if (sugar >= 140 && sugar <= 200) return 'text-yellow-600';
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* BMI Calculator */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Calculator className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">BMI Calculator</h3>
            <p className="text-gray-600">بی ایم آئی کیلکولیٹر</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Height (cm) / قد
              </label>
              <input
                type="number"
                value={bmiData.height}
                onChange={(e) => setBmiData(prev => ({ ...prev, height: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter height in cm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weight (kg) / وزن
              </label>
              <input
                type="number"
                value={bmiData.weight}
                onChange={(e) => setBmiData(prev => ({ ...prev, weight: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter weight in kg"
              />
            </div>
            <button
              onClick={calculateBMI}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Calculate BMI / حساب کریں
            </button>
          </div>

          {bmiData.bmi && (
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{bmiData.bmi}</div>
                <div className="text-lg font-medium text-gray-800 mb-1">BMI Score</div>
                <div className={`text-sm font-medium px-3 py-1 rounded-full inline-block ${
                  bmiData.bmi < 18.5 ? 'bg-yellow-100 text-yellow-800' :
                  bmiData.bmi < 25 ? 'bg-green-100 text-green-800' :
                  bmiData.bmi < 30 ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {bmiData.category}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Vital Signs Input */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-red-100 rounded-lg">
            <Heart className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Record Vitals</h3>
            <p className="text-gray-600">اہم علامات درج کریں</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blood Pressure / بلڈ پریشر
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={vitals.bloodPressure.systolic}
                onChange={(e) => handleVitalChange('bloodPressure.systolic', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="120"
              />
              <span className="flex items-center text-gray-500">/</span>
              <input
                type="number"
                value={vitals.bloodPressure.diastolic}
                onChange={(e) => handleVitalChange('bloodPressure.diastolic', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="80"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Heart Rate (BPM) / دل کی رفتار
            </label>
            <input
              type="number"
              value={vitals.heartRate}
              onChange={(e) => handleVitalChange('heartRate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              placeholder="72"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Temperature (°C) / درجہ حرارت
            </label>
            <input
              type="number"
              step="0.1"
              value={vitals.temperature}
              onChange={(e) => handleVitalChange('temperature', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              placeholder="36.5"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blood Sugar (mg/dL) / بلڈ شوگر
            </label>
            <input
              type="number"
              value={vitals.bloodSugar}
              onChange={(e) => handleVitalChange('bloodSugar', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              placeholder="100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Oxygen Level (%) / آکسیجن لیول
            </label>
            <input
              type="number"
              value={vitals.oxygenLevel}
              onChange={(e) => handleVitalChange('oxygenLevel', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              placeholder="98"
            />
          </div>
        </div>

        <button
          onClick={saveVitals}
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
        >
          Save Vitals / محفوظ کریں
        </button>
      </div>

      {/* Recent Readings */}
      {recentReadings.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg">
              <Activity className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Recent Readings</h3>
              <p className="text-gray-600">حالیہ ریڈنگز</p>
            </div>
          </div>

          <div className="space-y-4">
            {recentReadings.map((reading) => (
              <div key={reading.id} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      {new Date(reading.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                  {reading.bloodPressure.systolic && (
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span className={getStatusColor(reading.bloodPressure, 'bp')}>
                        {reading.bloodPressure.systolic}/{reading.bloodPressure.diastolic}
                      </span>
                    </div>
                  )}
                  
                  {reading.heartRate && (
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-pink-500" />
                      <span className={getStatusColor(reading.heartRate, 'hr')}>
                        {reading.heartRate} BPM
                      </span>
                    </div>
                  )}
                  
                  {reading.temperature && (
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-orange-500" />
                      <span className={getStatusColor(reading.temperature, 'temp')}>
                        {reading.temperature}°C
                      </span>
                    </div>
                  )}
                  
                  {reading.bloodSugar && (
                    <div className="flex items-center space-x-2">
                      <Droplets className="h-4 w-4 text-blue-500" />
                      <span className={getStatusColor(reading.bloodSugar, 'sugar')}>
                        {reading.bloodSugar} mg/dL
                      </span>
                    </div>
                  )}
                  
                  {reading.oxygenLevel && (
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-cyan-500" />
                      <span className="text-cyan-600">
                        {reading.oxygenLevel}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}