'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import HealthMateLogo from '../../components/HealthMateLogo';
import { 
  Heart, 
  ArrowLeft,
  User,
  Calendar,
  FileText,
  Activity,
  TrendingUp,
  Clock,
  Filter,
  Search,
  Eye,
  Plus,
  Stethoscope,
  Droplets,
  Scale,
  Thermometer,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  BarChart3
} from 'lucide-react';

export default function Timeline() {
  const [user, setUser] = useState(null);
  const [timelineData, setTimelineData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());
  const router = useRouter();

  const filterOptions = [
    { value: 'all', label: 'All Items' },
    { value: 'reports', label: 'Reports Only' },
    { value: 'vitals', label: 'Vitals Only' },
    { value: 'blood_test', label: 'Blood Tests' },
    { value: 'bp_readings', label: 'BP Readings' },
    { value: 'sugar_readings', label: 'Sugar Readings' }
  ];

  const loadTimelineData = async () => {
    try {
      setLoading(true);
      
      // Mock data for now - replace with actual API call
      const mockData = [
        {
          id: 1,
          type: 'report',
          title: 'Blood Test Results',
          date: '2024-01-15',
          reportType: 'blood_test',
          summary: 'Cholesterol levels slightly elevated. Overall good health indicators.',
          status: 'normal',
          details: {
            hemoglobin: '14.2 g/dL',
            glucose: '98 mg/dL',
            cholesterol: '210 mg/dL'
          }
        },
        {
          id: 2,
          type: 'vitals',
          title: 'Blood Pressure Reading',
          date: '2024-01-20',
          reportType: 'bp_readings',
          summary: 'Blood pressure within normal range.',
          status: 'normal',
          details: {
            systolic: '120 mmHg',
            diastolic: '80 mmHg',
            pulse: '72 bpm'
          }
        },
        {
          id: 3,
          type: 'report',
          title: 'X-Ray Report',
          date: '2024-01-25',
          reportType: 'xray',
          summary: 'Chest X-ray shows clear lungs with no abnormalities.',
          status: 'normal',
          details: {
            findings: 'No acute cardiopulmonary abnormalities',
            impression: 'Normal chest X-ray'
          }
        },
        {
          id: 4,
          type: 'vitals',
          title: 'Sugar Level Check',
          date: '2024-02-01',
          reportType: 'sugar_readings',
          summary: 'Post-meal glucose slightly elevated.',
          status: 'attention',
          details: {
            fasting: '95 mg/dL',
            postMeal: '165 mg/dL',
            hba1c: '5.8%'
          }
        },
        {
          id: 5,
          type: 'report',
          title: 'Lipid Profile',
          date: '2024-02-10',
          reportType: 'blood_test',
          summary: 'Lipid levels improved compared to previous tests.',
          status: 'improving',
          details: {
            totalCholesterol: '195 mg/dL',
            ldl: '120 mg/dL',
            hdl: '55 mg/dL',
            triglycerides: '140 mg/dL'
          }
        }
      ];

      setTimelineData(mockData);
    } catch (error) {
      console.error('Error loading timeline data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTimelineData = useCallback(() => {
    let filtered = [...timelineData];

    // Filter by type
    if (selectedFilter !== 'all') {
      if (selectedFilter === 'reports') {
        filtered = filtered.filter(item => item.type === 'report');
      } else if (selectedFilter === 'vitals') {
        filtered = filtered.filter(item => item.type === 'vitals');
      } else if (selectedFilter === 'blood_test') {
        filtered = filtered.filter(item => 
          item.type === 'report' && item.reportType === 'blood_test'
        );
      } else if (selectedFilter === 'bp_readings') {
        filtered = filtered.filter(item => 
          item.type === 'vitals' && item.bloodPressure
        );
      } else if (selectedFilter === 'sugar_readings') {
        filtered = filtered.filter(item => 
          item.type === 'vitals' && item.bloodSugar
        );
      }
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.fileName && item.fileName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by month
    if (selectedMonth) {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.date);
        const selectedDate = new Date(selectedMonth);
        return itemDate.getMonth() === selectedDate.getMonth() && 
               itemDate.getFullYear() === selectedDate.getFullYear();
      });
    }

    setFilteredData(filtered);
  }, [timelineData, searchTerm, selectedFilter, selectedMonth]);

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

    loadTimelineData();
  }, [router]);

  useEffect(() => {
    filterTimelineData();
  }, [timelineData, searchTerm, selectedFilter, selectedMonth, filterTimelineData]);

  const toggleItemExpansion = (itemId) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getItemIcon = (item) => {
    if (item.type === 'report') {
      switch (item.reportType) {
        case 'blood_test': return <Droplets className="h-5 w-5 text-red-600" />;
        case 'xray': return <Eye className="h-5 w-5 text-blue-600" />;
        default: return <FileText className="h-5 w-5 text-gray-600" />;
      }
    } else {
      return <Activity className="h-5 w-5 text-green-600" />;
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent': return 'border-l-red-500 bg-red-50';
      case 'attention': return 'border-l-orange-500 bg-orange-50';
      case 'routine': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const generateMonthOptions = () => {
    const months = new Set();
    timelineData.forEach(item => {
      const month = new Date(item.date).toISOString().substr(0, 7);
      months.add(month);
    });
    return Array.from(months).sort().reverse();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading timeline...</p>
        </div>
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
                <h1 className="text-xl font-bold text-gray-900">Health Timeline</h1>
                <p className="text-sm text-gray-500">Health History</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/add-vitals"
                className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Vitals</span>
              </Link>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">{user?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search timeline..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Filter by Type */}
            <div className="relative">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Filter by Month */}
            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Months</option>
                {generateMonthOptions().map((month) => (
                  <option key={month} value={month}>
                    {new Date(month + '-01').toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long' 
                    })}
                  </option>
                ))}
              </select>
              <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredData.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedFilter !== 'all' || selectedMonth
                ? 'Try adjusting your filters to see more results.'
                : 'Start by uploading a report or adding vitals to see your health timeline.'}
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/upload-report"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Upload Report
              </Link>
              <Link
                href="/add-vitals"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Add Vitals
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 text-center">
                <FileText className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {filteredData.filter(item => item.type === 'report').length}
                </div>
                <div className="text-sm text-gray-600">Reports</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {filteredData.filter(item => item.type === 'vitals').length}
                </div>
                <div className="text-sm text-gray-600">Vitals</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {filteredData.filter(item => 
                    item.type === 'vitals' && item.bloodPressure
                  ).length}
                </div>
                <div className="text-sm text-gray-600">BP Readings</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <BarChart3 className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {Math.round(
                    (filteredData.filter(item => new Date(item.date) > new Date(Date.now() - 30*24*60*60*1000)).length / 30) * 7
                  )}
                </div>
                <div className="text-sm text-gray-600">Per Week</div>
              </div>
            </div>

            {/* Timeline Items */}
            <div className="space-y-4">
              {filteredData.map((item) => (
                <div 
                  key={item.id} 
                  className={`bg-white rounded-lg border-l-4 shadow-sm hover:shadow-md transition-shadow ${
                    item.type === 'report' ? getUrgencyColor(item.urgency) : 'border-l-green-500 bg-green-50'
                  }`}
                >
                  <div className="p-6">
                    {/* Item Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          {getItemIcon(item)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {item.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {formatDate(item.date)}
                            </span>
                            <span className="capitalize">
                              {item.type === 'report' ? 'Medical Report' : 'Vitals Record'}
                            </span>
                            {item.type === 'report' && (
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                item.status === 'analyzed' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {item.status === 'analyzed' ? 'Analyzed' : 'Processing'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleItemExpansion(item.id)}
                        className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {expandedItems.has(item.id) ? (
                          <ChevronDown className="h-5 w-5" />
                        ) : (
                          <ChevronRight className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {/* Item Summary */}
                    <div className="mb-4">
                      {item.type === 'report' ? (
                        <div>
                          {item.aiSummary && (
                            <p className="text-gray-700 mb-2">{item.aiSummary}</p>
                          )}
                          {item.notes && (
                            <p className="text-sm text-gray-600">{item.notes}</p>
                          )}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          {item.bloodPressure && (
                            <div className="flex items-center space-x-2">
                              <Stethoscope className="h-4 w-4 text-red-500" />
                              <span>
                                {item.bloodPressure.systolic}/{item.bloodPressure.diastolic} mmHg
                              </span>
                            </div>
                          )}
                          {item.bloodSugar && (
                            <div className="flex items-center space-x-2">
                              <Droplets className="h-4 w-4 text-blue-500" />
                              <span>
                                {item.bloodSugar.fasting ? `${item.bloodSugar.fasting} (F)` : 
                                 item.bloodSugar.random ? `${item.bloodSugar.random} (R)` : ''} mg/dL
                              </span>
                            </div>
                          )}
                          {item.weight && (
                            <div className="flex items-center space-x-2">
                              <Scale className="h-4 w-4 text-green-500" />
                              <span>{item.weight} kg</span>
                            </div>
                          )}
                          {item.heartRate && (
                            <div className="flex items-center space-x-2">
                              <Activity className="h-4 w-4 text-purple-500" />
                              <span>{item.heartRate} bpm</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {expandedItems.has(item.id) && (
                      <div className="border-t border-gray-200 pt-4 mt-4">
                        {item.type === 'report' ? (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-600">File Name:</span>
                              <span className="text-sm text-gray-900">{item.fileName}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-600">Report Type:</span>
                              <span className="text-sm text-gray-900 capitalize">
                                {item.reportType.replace('_', ' ')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-600">Urgency:</span>
                              <span className={`text-sm font-medium capitalize ${
                                item.urgency === 'urgent' ? 'text-red-600' :
                                item.urgency === 'attention' ? 'text-orange-600' : 'text-green-600'
                              }`}>
                                {item.urgency}
                              </span>
                            </div>
                            <div className="flex justify-end space-x-3 mt-4">
                              <Link
                                href={`/view-report?id=${item.id}`}
                                className="flex items-center space-x-2 px-3 py-2 text-blue-600 hover:text-blue-800 transition-colors"
                              >
                                <Eye className="h-4 w-4" />
                                <span>View Report</span>
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {/* All Vital Signs */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {item.temperature && (
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-600">Temperature:</span>
                                  <span className="text-sm text-gray-900">{item.temperature}°F</span>
                                </div>
                              )}
                              {item.mood && (
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-600">Mood:</span>
                                  <span className="text-sm text-gray-900 capitalize">{item.mood}</span>
                                </div>
                              )}
                            </div>

                            {/* Symptoms */}
                            {item.symptoms && item.symptoms.length > 0 && (
                              <div>
                                <span className="text-sm font-medium text-gray-600 block mb-2">Symptoms:</span>
                                <div className="flex flex-wrap gap-2">
                                  {item.symptoms.map((symptom, index) => (
                                    <span 
                                      key={index}
                                      className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                                    >
                                      {symptom}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Notes */}
                            {item.notes && (
                              <div>
                                <span className="text-sm font-medium text-gray-600 block mb-2">Notes:</span>
                                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                                  {item.notes}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Quick Actions */}
                    <div className="flex justify-end space-x-3 mt-4">
                      {item.type === 'report' && (
                        <Link
                          href={`/view-report?id=${item.id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                        >
                          View Details →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}