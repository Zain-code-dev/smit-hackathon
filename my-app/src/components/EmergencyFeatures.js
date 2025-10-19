'use client';

import { useState, useEffect } from 'react';
import { 
  Shield, 
  Phone, 
  User, 
  Heart, 
  AlertTriangle, 
  Plus, 
  Edit3, 
  Trash2,
  Contact,
  MapPin,
  Clock,
  Activity,
  FileText,
  Save,
  Camera,
  Zap
} from 'lucide-react';

export default function EmergencyFeatures() {
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [medicalInfo, setMedicalInfo] = useState({
    bloodType: '',
    allergies: '',
    medicalConditions: '',
    currentMedications: '',
    emergencyNotes: '',
    insuranceInfo: '',
    doctorName: '',
    doctorPhone: ''
  });
  const [showAddContact, setShowAddContact] = useState(false);
  const [showMedicalId, setShowMedicalId] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: '',
    address: ''
  });
  const [sosActivated, setSosActivated] = useState(false);

  const relationships = [
    'Spouse',
    'Parent',
    'Child',
    'Sibling',
    'Friend',
    'Neighbor',
    'Doctor',
    'Other'
  ];

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Load data from localStorage
  useEffect(() => {
    const savedContacts = localStorage.getItem('emergencyContacts');
    const savedMedicalInfo = localStorage.getItem('medicalInfo');
    
    if (savedContacts) {
      setEmergencyContacts(JSON.parse(savedContacts));
    }
    if (savedMedicalInfo) {
      setMedicalInfo(JSON.parse(savedMedicalInfo));
    }
  }, []);

  // Save emergency contacts
  const saveContacts = (contacts) => {
    setEmergencyContacts(contacts);
    localStorage.setItem('emergencyContacts', JSON.stringify(contacts));
  };

  // Add emergency contact
  const addContact = () => {
    const contact = {
      ...newContact,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    
    const updatedContacts = [...emergencyContacts, contact];
    saveContacts(updatedContacts);
    
    setNewContact({ name: '', relationship: '', phone: '', email: '', address: '' });
    setShowAddContact(false);
  };

  // Delete contact
  const deleteContact = (id) => {
    const updatedContacts = emergencyContacts.filter(contact => contact.id !== id);
    saveContacts(updatedContacts);
  };

  // Save medical info
  const saveMedicalInfo = () => {
    localStorage.setItem('medicalInfo', JSON.stringify(medicalInfo));
    alert('Medical information saved! / طبی معلومات محفوظ ہو گئیں!');
  };

  // SOS function
  const activateSOS = () => {
    setSosActivated(true);
    
    // Create emergency message
    const message = `🚨 EMERGENCY ALERT / ہنگامی انتباہ 🚨
    
This is an automated emergency message from HealthMate app.
یہ HealthMate ایپ سے خودکار ہنگامی پیغام ہے۔

Patient needs immediate assistance!
مریض کو فوری مدد کی ضرورت ہے!

Current Location: Please check GPS
موجودہ مقام: GPS چیک کریں

Time: ${new Date().toLocaleString()}
وقت: ${new Date().toLocaleString()}

Medical Info:
Blood Type: ${medicalInfo.bloodType || 'Not specified'}
Allergies: ${medicalInfo.allergies || 'None specified'}
Conditions: ${medicalInfo.medicalConditions || 'None specified'}
Medications: ${medicalInfo.currentMedications || 'None specified'}

This is an automated message. Please respond immediately.
یہ ایک خودکار پیغام ہے۔ فوری جواب دیں۔`;

    // Simulate emergency actions
    if (emergencyContacts.length > 0) {
      // In a real app, this would send SMS/calls to emergency contacts
      console.log('Sending emergency alerts to:', emergencyContacts);
      alert(`Emergency alert sent to ${emergencyContacts.length} contacts!`);
    }

    // Auto-deactivate after 30 seconds
    setTimeout(() => setSosActivated(false), 30000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-red-100 rounded-lg">
          <Shield className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Emergency Features</h2>
          <p className="text-gray-600">ہنگامی خصوصیات</p>
        </div>
      </div>

      {/* SOS Button */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
        <div className="text-center">
          <div className="mb-4">
            <AlertTriangle className="h-16 w-16 mx-auto text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Emergency SOS</h3>
          <p className="mb-6 opacity-90">ہنگامی ایس او ایس</p>
          <p className="text-sm mb-6 opacity-75">
            Press and hold for 3 seconds to send emergency alert to all contacts
            <br />
            تمام رابطوں کو ہنگامی انتباہ بھیجنے کے لیے 3 سیکنڈ دبائیں
          </p>
          <button
            onClick={activateSOS}
            disabled={sosActivated}
            className={`px-8 py-4 rounded-full text-xl font-bold transition-all transform ${
              sosActivated 
                ? 'bg-yellow-500 scale-110 animate-pulse cursor-not-allowed' 
                : 'bg-white text-red-600 hover:scale-105 hover:shadow-lg'
            }`}
          >
            {sosActivated ? '🚨 SOS ACTIVATED' : '🆘 SOS'}
          </button>
          {sosActivated && (
            <p className="mt-4 text-yellow-200 font-semibold animate-pulse">
              Emergency alert sent! / ہنگامی انتباہ بھیجا گیا!
            </p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setShowMedicalId(true)}
          className="bg-white border-2 border-blue-200 rounded-xl p-4 hover:border-blue-400 transition-colors"
        >
          <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900">Medical ID</h3>
          <p className="text-sm text-gray-600">طبی شناخت</p>
        </button>
        
        <a href="tel:1122" className="bg-white border-2 border-green-200 rounded-xl p-4 hover:border-green-400 transition-colors">
          <Phone className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900">Call 1122</h3>
          <p className="text-sm text-gray-600">Rescue Service</p>
        </a>
        
        <a href="tel:115" className="bg-white border-2 border-purple-200 rounded-xl p-4 hover:border-purple-400 transition-colors">
          <Heart className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-900">Call 115</h3>
          <p className="text-sm text-gray-600">Health Helpline</p>
        </a>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Contact className="h-6 w-6 text-orange-600" />
            <h3 className="text-xl font-bold text-gray-900">Emergency Contacts</h3>
            <span className="text-gray-600">ہنگامی رابطے</span>
          </div>
          <button
            onClick={() => setShowAddContact(true)}
            className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add Contact</span>
          </button>
        </div>

        {emergencyContacts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Contact className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No emergency contacts added</p>
            <p className="text-sm">ابھی تک کوئی ہنگامی رابطہ شامل نہیں</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{contact.name}</h4>
                    <p className="text-sm text-gray-600">{contact.relationship}</p>
                  </div>
                  <button
                    onClick={() => deleteContact(contact.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <a href={`tel:${contact.phone}`} className="text-blue-600 hover:text-blue-800">
                      {contact.phone}
                    </a>
                  </div>
                  {contact.email && (
                    <div className="flex items-center space-x-2">
                      <span>@</span>
                      <span>{contact.email}</span>
                    </div>
                  )}
                  {contact.address && (
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{contact.address}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Contact Modal */}
      {showAddContact && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add Emergency Contact</h3>
              <button
                onClick={() => setShowAddContact(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name / نام
                </label>
                <input
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Contact name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Relationship / رشتہ
                </label>
                <select
                  value={newContact.relationship}
                  onChange={(e) => setNewContact(prev => ({ ...prev, relationship: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select relationship</option>
                  {relationships.map(rel => (
                    <option key={rel} value={rel}>{rel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number / فون نمبر
                </label>
                <input
                  type="tel"
                  value={newContact.phone}
                  onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Optional) / ای میل
                </label>
                <input
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address (Optional) / پتہ
                </label>
                <input
                  type="text"
                  value={newContact.address}
                  onChange={(e) => setNewContact(prev => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Address"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={addContact}
                  disabled={!newContact.name || !newContact.phone}
                  className="flex-1 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add Contact
                </button>
                <button
                  onClick={() => setShowAddContact(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Medical ID Modal */}
      {showMedicalId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Medical ID / طبی شناخت</h3>
              <button
                onClick={() => setShowMedicalId(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Type / خون کا گروپ
                </label>
                <select
                  value={medicalInfo.bloodType}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, bloodType: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select blood type</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Allergies / الرجی
                </label>
                <textarea
                  value={medicalInfo.allergies}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, allergies: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="List any allergies..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medical Conditions / طبی حالات
                </label>
                <textarea
                  value={medicalInfo.medicalConditions}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, medicalConditions: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="List medical conditions..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Medications / موجودہ ادویات
                </label>
                <textarea
                  value={medicalInfo.currentMedications}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, currentMedications: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="List current medications..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Doctor / بنیادی ڈاکٹر
                  </label>
                  <input
                    type="text"
                    value={medicalInfo.doctorName}
                    onChange={(e) => setMedicalInfo(prev => ({ ...prev, doctorName: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Doctor name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Doctor Phone / ڈاکٹر کا فون
                  </label>
                  <input
                    type="tel"
                    value={medicalInfo.doctorPhone}
                    onChange={(e) => setMedicalInfo(prev => ({ ...prev, doctorPhone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Doctor phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Insurance Information / انشورنس کی معلومات
                </label>
                <input
                  type="text"
                  value={medicalInfo.insuranceInfo}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, insuranceInfo: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Insurance details"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Notes / ہنگامی نوٹس
                </label>
                <textarea
                  value={medicalInfo.emergencyNotes}
                  onChange={(e) => setMedicalInfo(prev => ({ ...prev, emergencyNotes: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Important emergency information..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={saveMedicalInfo}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Save className="h-5 w-5" />
                  <span>Save Medical ID</span>
                </button>
                <button
                  onClick={() => setShowMedicalId(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}