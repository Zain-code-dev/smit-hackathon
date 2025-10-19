'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import HealthMateLogo from '../../components/HealthMateLogo';
import HealthMetrics from '../../components/HealthMetrics';
import MedicineReminder from '../../components/MedicineReminder';
import AppointmentManager from '../../components/AppointmentManager';
import EmergencyFeatures from '../../components/EmergencyFeatures';
import LifestyleTracking from '../../components/LifestyleTracking';
import HealthAnalytics from '../../components/HealthAnalytics';
import { 
  User, 
  FileText, 
  Calendar, 
  TrendingUp, 
  Bell,
  Settings,
  LogOut,
  Activity,
  Heart,
  Pill,
  Shield,
  Utensils,
  BarChart3,
  Plus,
  Upload,
  Clock,
  Eye,
  AlertCircle
} from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [files, setFiles] = useState([]);
  const [vitals, setVitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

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

    // Fetch dashboard data
    fetchDashboardData();
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch recent files
      const filesResponse = await fetch('http://localhost:5001/api/files?limit=5', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (filesResponse.ok) {
        const filesData = await filesResponse.json();
        setFiles(filesData.data.files || []);
      }

      // Note: Vitals API will be implemented later
      setVitals([]);
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-all duration-700">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 animate-fade-in-down transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3 animate-slide-in-left">
              <div className="transform hover:scale-110 transition-transform duration-300">
                <HealthMateLogo size={32} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">HealthMate Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Your Smart Health Companion</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-slide-in-right">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-sm transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-600">
            Welcome! Here&apos;s your comprehensive health overview and management tools.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Link href="/upload-report" className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <Upload className="h-8 w-8" />
              <div>
                <h3 className="font-semibold">Upload Report</h3>
                <p className="text-sm text-blue-100">Add medical files</p>
              </div>
            </div>
          </Link>
          
          <Link href="/add-vitals" className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8" />
              <div>
                <h3 className="font-semibold">Add Vitals</h3>
                <p className="text-sm text-green-100">BP, Sugar, Weight</p>
              </div>
            </div>
          </Link>
          
          <Link href="/timeline" className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <Clock className="h-8 w-8" />
              <div>
                <h3 className="font-semibold">Timeline</h3>
                <p className="text-sm text-purple-100">Health history</p>
              </div>
            </div>
          </Link>
          
          <Link href="/view-report?id=report_1" className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-xl transition-colors">
            <div className="flex items-center space-x-3">
              <Eye className="h-8 w-8" />
              <div>
                <h3 className="font-semibold">View Reports</h3>
                <p className="text-sm text-orange-100">AI analysis & preview</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-3xl font-bold text-gray-900">{files.length}</p>
                <p className="text-sm text-gray-500">Medical files uploaded</p>
              </div>
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Vitals Entries</p>
                <p className="text-3xl font-bold text-gray-900">{vitals.length}</p>
                <p className="text-sm text-gray-500">Manual recordings</p>
              </div>
              <Activity className="h-12 w-12 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">AI Analyses</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
                <p className="text-sm text-gray-500">Reports analyzed</p>
              </div>
              <TrendingUp className="h-12 w-12 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Reports */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
                <Link href="/upload-report" className="text-blue-600 hover:text-blue-700 text-sm">
                  Upload New
                </Link>
              </div>
            </div>
            <div className="p-6">
              {files.length > 0 ? (
                <div className="space-y-4">
                  {files.slice(0, 5).map((file) => (
                    <div key={file._id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0">
                        <FileText className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {file.originalName}
                        </p>
                        <p className="text-sm text-gray-500">
                          {file.reportType} • {new Date(file.reportDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Link
                        href={`/view-report/${file._id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        View
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">No reports uploaded yet</p>
                  <Link
                    href="/upload-report"
                    className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Upload First Report</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Recent Vitals */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Recent Vitals</h3>
                <Link href="/add-vitals" className="text-green-600 hover:text-green-700 text-sm">
                  Add New
                </Link>
              </div>
            </div>
            <div className="p-6">
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No vitals recorded yet</p>
                <Link
                  href="/add-vitals"
                  className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  <Plus className="h-4 w-4" />
                  <span>Record Vitals</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Health Tips */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Health Tip of the Day</h4>
              <p className="text-gray-700 mb-2">
                Regular health monitoring helps in early detection of issues. 
                Upload your reports and track vitals regularly for better health management.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Urdu:</strong> Muntazim health monitoring se problems ka jald pata chal jata hai. 
                Apni reports upload kariye aur vitals track kariye.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}