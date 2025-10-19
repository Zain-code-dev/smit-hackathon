'use client';

import { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  Phone, 
  Plus, 
  Edit3, 
  Trash2,
  AlertCircle,
  CheckCircle,
  Video,
  FileText,
  Bell
} from 'lucide-react';

export default function AppointmentManager() {
  const [appointments, setAppointments] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [newAppointment, setNewAppointment] = useState({
    doctorName: '',
    specialty: '',
    hospital: '',
    date: '',
    time: '',
    type: 'in-person',
    reason: '',
    phone: '',
    address: '',
    notes: '',
    reminderSet: true
  });

  const specialties = [
    'General Physician',
    'Cardiologist',
    'Neurologist',
    'Orthopedic',
    'Dermatologist',
    'Gynecologist',
    'Pediatrician',
    'Psychiatrist',
    'ENT Specialist',
    'Eye Specialist'
  ];

  // Load appointments from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('appointments');
    if (saved) {
      setAppointments(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  const saveAppointments = (updatedAppointments) => {
    setAppointments(updatedAppointments);
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
  };

  // Add or update appointment
  const saveAppointment = () => {
    const appointment = {
      ...newAppointment,
      id: editingAppointment?.id || Date.now(),
      createdAt: editingAppointment?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'scheduled'
    };

    let updatedAppointments;
    if (editingAppointment) {
      updatedAppointments = appointments.map(apt => 
        apt.id === editingAppointment.id ? appointment : apt
      );
    } else {
      updatedAppointments = [...appointments, appointment];
    }

    saveAppointments(updatedAppointments);
    resetForm();
  };

  // Delete appointment
  const deleteAppointment = (id) => {
    const updatedAppointments = appointments.filter(apt => apt.id !== id);
    saveAppointments(updatedAppointments);
  };

  // Mark appointment as completed
  const markCompleted = (id) => {
    const updatedAppointments = appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'completed', completedAt: new Date().toISOString() } : apt
    );
    saveAppointments(updatedAppointments);
  };

  // Reset form
  const resetForm = () => {
    setNewAppointment({
      doctorName: '',
      specialty: '',
      hospital: '',
      date: '',
      time: '',
      type: 'in-person',
      reason: '',
      phone: '',
      address: '',
      notes: '',
      reminderSet: true
    });
    setShowAddForm(false);
    setEditingAppointment(null);
  };

  // Edit appointment
  const editAppointment = (appointment) => {
    setNewAppointment(appointment);
    setEditingAppointment(appointment);
    setShowAddForm(true);
  };

  // Get upcoming appointments
  const upcomingAppointments = appointments
    .filter(apt => {
      const appointmentDateTime = new Date(`${apt.date}T${apt.time}`);
      return appointmentDateTime > new Date() && apt.status === 'scheduled';
    })
    .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));

  // Get past appointments
  const pastAppointments = appointments
    .filter(apt => {
      const appointmentDateTime = new Date(`${apt.date}T${apt.time}`);
      return appointmentDateTime <= new Date() || apt.status === 'completed';
    })
    .sort((a, b) => new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`));

  const getStatusColor = (appointment) => {
    const now = new Date();
    const appointmentDateTime = new Date(`${appointment.date}T${appointment.time}`);
    
    if (appointment.status === 'completed') return 'bg-green-100 text-green-800';
    if (appointmentDateTime < now) return 'bg-red-100 text-red-800';
    
    const timeDiff = appointmentDateTime - now;
    const hoursUntil = timeDiff / (1000 * 60 * 60);
    
    if (hoursUntil <= 24) return 'bg-yellow-100 text-yellow-800';
    return 'bg-blue-100 text-blue-800';
  };

  const getStatusText = (appointment) => {
    const now = new Date();
    const appointmentDateTime = new Date(`${appointment.date}T${appointment.time}`);
    
    if (appointment.status === 'completed') return 'Completed';
    if (appointmentDateTime < now) return 'Missed';
    
    const timeDiff = appointmentDateTime - now;
    const hoursUntil = timeDiff / (1000 * 60 * 60);
    
    if (hoursUntil <= 24) return 'Today';
    return 'Upcoming';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
            <p className="text-gray-600">Appointment Time</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Next Appointment Alert */}
      {upcomingAppointments.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 p-4 rounded-lg">
          <div className="flex items-center space-x-3">
            <Bell className="h-6 w-6 text-blue-600" />
            <div>
              <h3 className="font-semibold text-blue-900">Next Appointment</h3>
              <p className="text-blue-800">
                Dr. {upcomingAppointments[0].doctorName} on {upcomingAppointments[0].date} at {upcomingAppointments[0].time}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Appointments */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          Upcoming Appointments
        </h3>
        
        {upcomingAppointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No upcoming appointments</p>
            <p className="text-sm">No upcoming appointments</p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-5 w-5 text-gray-500" />
                        <h4 className="font-semibold text-gray-900">Dr. {appointment.doctorName}</h4>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment)}`}>
                        {getStatusText(appointment)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <span>{appointment.specialty}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{appointment.hospital}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{appointment.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{appointment.time}</span>
                      </div>
                      {appointment.type === 'video' && (
                        <div className="flex items-center space-x-2">
                          <Video className="h-4 w-4" />
                          <span>Video Call</span>
                        </div>
                      )}
                      {appointment.phone && (
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4" />
                          <span>{appointment.phone}</span>
                        </div>
                      )}
                    </div>
                    
                    {appointment.reason && (
                      <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                        <strong>Reason:</strong> {appointment.reason}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => editAppointment(appointment)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => markCompleted(appointment.id)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteAppointment(appointment.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Appointments */}
      {pastAppointments.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Past Appointments / پرانی ملاقاتیں
          </h3>
          
          <div className="space-y-3">
            {pastAppointments.slice(0, 5).map((appointment) => (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-3 opacity-75">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">Dr. {appointment.doctorName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment)}`}>
                        {getStatusText(appointment)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{appointment.specialty}</span>
                      <span>{appointment.date}</span>
                      <span>{appointment.time}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteAppointment(appointment.id)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Appointment Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {editingAppointment ? 'Edit Appointment' : 'Book New Appointment'}
              </h3>
              <button
                onClick={resetForm}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Doctor Name / ڈاکٹر کا نام
                  </label>
                  <input
                    type="text"
                    value={newAppointment.doctorName}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, doctorName: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter doctor name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialty / تخصص
                  </label>
                  <select
                    value={newAppointment.specialty}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, specialty: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select specialty</option>
                    {specialties.map(specialty => (
                      <option key={specialty} value={specialty}>
                        {specialty}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hospital/Clinic / ہسپتال/کلینک
                </label>
                <input
                  type="text"
                  value={newAppointment.hospital}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, hospital: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter hospital or clinic name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date / تاریخ
                  </label>
                  <input
                    type="date"
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time / وقت
                  </label>
                  <input
                    type="time"
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Appointment Type / ملاقات کی قسم
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="type"
                      value="in-person"
                      checked={newAppointment.type === 'in-person'}
                      onChange={(e) => setNewAppointment(prev => ({ ...prev, type: e.target.value }))}
                      className="text-blue-600"
                    />
                    <span>In-Person / ذاتی ملاقات</span>
                  </label>
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="type"
                      value="video"
                      checked={newAppointment.type === 'video'}
                      onChange={(e) => setNewAppointment(prev => ({ ...prev, type: e.target.value }))}
                      className="text-blue-600"
                    />
                    <span>Video Call / ویڈیو کال</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Visit / ملاقات کی وجہ
                </label>
                <input
                  type="text"
                  value={newAppointment.reason}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, reason: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of reason"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number / فون نمبر
                  </label>
                  <input
                    type="tel"
                    value={newAppointment.phone}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Contact number"
                  />
                </div>
                {newAppointment.type === 'in-person' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address / پتہ
                    </label>
                    <input
                      type="text"
                      value={newAppointment.address}
                      onChange={(e) => setNewAppointment(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Hospital/clinic address"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes / نوٹس
                </label>
                <textarea
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Any additional notes..."
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="reminder"
                  checked={newAppointment.reminderSet}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, reminderSet: e.target.checked }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="reminder" className="text-sm text-gray-700">
                  Set reminder / یاد دہانی سیٹ کریں
                </label>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={saveAppointment}
                  disabled={!newAppointment.doctorName || !newAppointment.date || !newAppointment.time}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {editingAppointment ? 'Update Appointment' : 'Book Appointment'}
                </button>
                <button
                  onClick={resetForm}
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