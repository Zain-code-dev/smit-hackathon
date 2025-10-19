'use client';

import { useState, useEffect } from 'react';
import { 
  Pill, 
  Clock, 
  Plus, 
  Trash2, 
  Bell, 
  CheckCircle,
  AlertCircle,
  Calendar,
  Settings,
  Edit3
} from 'lucide-react';

export default function MedicineReminder() {
  const [medicines, setMedicines] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    times: ['09:00'],
    startDate: '',
    endDate: '',
    instructions: '',
    withFood: false
  });
  const [todaySchedule, setTodaySchedule] = useState([]);

  // Load medicines from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('medicines');
    if (saved) {
      setMedicines(JSON.parse(saved));
    }
  }, []);

  // Generate today's schedule
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const schedule = [];

    medicines.forEach(medicine => {
      if (medicine.startDate <= today && (!medicine.endDate || medicine.endDate >= today)) {
        medicine.times.forEach(time => {
          schedule.push({
            id: `${medicine.id}-${time}`,
            medicine: medicine,
            time: time,
            taken: false,
            status: 'pending'
          });
        });
      }
    });

    schedule.sort((a, b) => a.time.localeCompare(b.time));
    setTodaySchedule(schedule);
  }, [medicines]);

  // Add new medicine
  const addMedicine = () => {
    const medicine = {
      ...newMedicine,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    const updatedMedicines = [...medicines, medicine];
    setMedicines(updatedMedicines);
    localStorage.setItem('medicines', JSON.stringify(updatedMedicines));

    // Reset form
    setNewMedicine({
      name: '',
      dosage: '',
      frequency: 'daily',
      times: ['09:00'],
      startDate: '',
      endDate: '',
      instructions: '',
      withFood: false
    });
    setShowAddForm(false);
  };

  // Delete medicine
  const deleteMedicine = (id) => {
    const updatedMedicines = medicines.filter(med => med.id !== id);
    setMedicines(updatedMedicines);
    localStorage.setItem('medicines', JSON.stringify(updatedMedicines));
  };

  // Mark dose as taken
  const markAsTaken = (scheduleId) => {
    setTodaySchedule(prev => 
      prev.map(item => 
        item.id === scheduleId 
          ? { ...item, taken: true, status: 'completed', takenAt: new Date().toISOString() }
          : item
      )
    );
  };

  // Update frequency times
  const updateFrequencyTimes = (frequency) => {
    let times = [];
    switch (frequency) {
      case 'once':
        times = ['09:00'];
        break;
      case 'twice':
        times = ['09:00', '21:00'];
        break;
      case 'thrice':
        times = ['09:00', '14:00', '21:00'];
        break;
      case 'four':
        times = ['09:00', '13:00', '17:00', '21:00'];
        break;
      default:
        times = ['09:00'];
    }
    
    setNewMedicine(prev => ({ ...prev, frequency, times }));
  };

  const frequencyOptions = [
    { value: 'once', label: 'Once Daily / دن میں ایک بار', times: 1 },
    { value: 'twice', label: 'Twice Daily / دن میں دو بار', times: 2 },
    { value: 'thrice', label: 'Three Times / دن میں تین بار', times: 3 },
    { value: 'four', label: 'Four Times / دن میں چار بار', times: 4 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-green-100 rounded-lg">
            <Pill className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Medicine Reminder</h2>
            <p className="text-gray-600">دوائی یاد دہانی</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Add Medicine</span>
        </button>
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="h-6 w-6 text-blue-600" />
          <h3 className="text-xl font-bold text-gray-900">Today&apos;s Schedule</h3>
          <span className="text-gray-600">آج کا شیڈول</span>
        </div>

        {todaySchedule.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Pill className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No medicines scheduled for today</p>
            <p className="text-sm">آج کے لیے کوئی دوائی نہیں</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todaySchedule.map((item) => (
              <div key={item.id} className={`p-4 rounded-lg border-2 transition-all ${
                item.taken 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      item.taken ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      {item.taken ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-600" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.medicine.name}</h4>
                      <p className="text-sm text-gray-600">{item.medicine.dosage}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{item.time}</span>
                        {item.medicine.withFood && (
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            With Food / کھانے کے ساتھ
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {!item.taken && (
                    <button
                      onClick={() => markAsTaken(item.id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Mark Taken
                    </button>
                  )}
                  
                  {item.taken && (
                    <div className="text-sm text-green-600 font-medium">
                      ✓ Taken at {new Date(item.takenAt).toLocaleTimeString()}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Medicine List */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">My Medicines / میری دوائیں</h3>
        
        {medicines.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Pill className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No medicines added yet</p>
            <p className="text-sm">ابھی تک کوئی دوائی شامل نہیں</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {medicines.map((medicine) => (
              <div key={medicine.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{medicine.name}</h4>
                    <p className="text-sm text-gray-600">{medicine.dosage}</p>
                  </div>
                  <button
                    onClick={() => deleteMedicine(medicine.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>Times: {medicine.times.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{medicine.startDate} to {medicine.endDate || 'Ongoing'}</span>
                  </div>
                  {medicine.instructions && (
                    <p className="text-gray-700 italic">{medicine.instructions}</p>
                  )}
                  {medicine.withFood && (
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      Take with food
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Medicine Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add New Medicine</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medicine Name / دوائی کا نام
                </label>
                <input
                  type="text"
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Enter medicine name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dosage / خوراک
                </label>
                <input
                  type="text"
                  value={newMedicine.dosage}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, dosage: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., 1 tablet, 5ml"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frequency / تعدد
                </label>
                <select
                  value={newMedicine.frequency}
                  onChange={(e) => updateFrequencyTimes(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  {frequencyOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date / شروع کی تاریخ
                  </label>
                  <input
                    type="date"
                    value={newMedicine.startDate}
                    onChange={(e) => setNewMedicine(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date / اختتام کی تاریخ (Optional)
                  </label>
                  <input
                    type="date"
                    value={newMedicine.endDate}
                    onChange={(e) => setNewMedicine(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instructions / ہدایات
                </label>
                <textarea
                  value={newMedicine.instructions}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, instructions: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows="3"
                  placeholder="Any special instructions..."
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="withFood"
                  checked={newMedicine.withFood}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, withFood: e.target.checked }))}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
                <label htmlFor="withFood" className="text-sm text-gray-700">
                  Take with food / کھانے کے ساتھ لیں
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={addMedicine}
                  disabled={!newMedicine.name || !newMedicine.dosage}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add Medicine
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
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