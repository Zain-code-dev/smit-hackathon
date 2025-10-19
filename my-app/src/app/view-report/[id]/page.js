'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import AIResponsePanel from '../../../components/AIResponsePanel';
import HealthMateLogo from '../../../components/HealthMateLogo';
import { 
  Heart, 
  ArrowLeft,
  User,
  Calendar,
  FileText,
  Download,
  Share2,
  Activity,
  Eye,
  AlertCircle,
  TrendingUp,
  Clock
} from 'lucide-react';

export default function ViewReport() {
  const [user, setUser] = useState(null);
  const [report, setReport] = useState(null);
  const [aiInsight, setAiInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const params = useParams();
  const reportId = params.id;

  const loadReport = useCallback(async (id) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      // First try to fetch from backend
      try {
        const reportResponse = await fetch(`http://localhost:5001/api/files/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (reportResponse.ok) {
          const reportData = await reportResponse.json();
          setReport(reportData.file);

          // Try to fetch existing AI insight
          const insightResponse = await fetch(`http://localhost:5001/api/ai/insight/${id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          if (insightResponse.ok) {
            const insightData = await insightResponse.json();
            setAiInsight(insightData.insight);
          } else {
            // Will generate AI analysis after component mounts
            console.log('No existing AI insight found');
          }
          
          setLoading(false);
          return;
        }
      } catch (backendError) {
        console.log('Backend not available, using mock data');
      }

      // Fallback to mock data for demo
      const mockReport = {
        _id: id,
        fileName: 'Sample_Blood_Test_Report.html',
        reportType: 'blood_test',
        uploadDate: '2025-10-18T10:30:00Z',
        fileUrl: '/Sample_Blood_Test_Report.html',
        notes: 'Comprehensive blood test report with detailed analysis',
        status: 'analyzed',
        doctorName: 'Dr. Sarah Ahmed',
        hospitalName: 'HealthCare Medical Center',
        createdAt: '2025-10-18T10:30:00Z'
      };

      // Mock AI insight with comprehensive analysis
      const mockInsight = {
        _id: 'insight_' + id,
        reportId: id,
        summary: 'Overall Health Assessment: Good with Minor Attention Required',
        keyFindings: [
          '🩸 Hemoglobin levels are optimal at 14.2 g/dL (Normal: 13.5-17.5)',
          '💉 Blood glucose levels are within normal range at 88 mg/dL',
          '⚠️ Total cholesterol slightly elevated at 220 mg/dL (Normal: <200)',
          '❤️ LDL cholesterol is high at 135 mg/dL (Normal: <100)',
          '✅ Liver enzymes ALT/AST within acceptable ranges',
          '✅ Kidney function tests show normal creatinine levels',
          '✅ Thyroid function (TSH) is normal at 2.8 mIU/L'
        ],
        recommendations: [
          '🥗 Adopt heart-healthy diet - increase fruits, vegetables, whole grains',
          '🏃‍♂️ Increase physical activity to 150 minutes moderate exercise per week',
          '🧈 Reduce saturated fat intake to manage cholesterol levels',
          '🐟 Add omega-3 rich foods (fish, nuts) to your diet',
          '📅 Schedule follow-up lipid profile test in 3 months',
          '🩺 Regular monitoring of blood pressure recommended',
          '💊 Discuss statin therapy options with your healthcare provider'
        ],
        riskFactors: [
          '📈 Elevated LDL cholesterol increases cardiovascular risk',
          '⚖️ Maintain healthy weight to support heart health',
          '🚭 Avoid smoking and excessive alcohol consumption',
          '👨‍⚕️ Family history assessment recommended'
        ],
        urgencyLevel: 'attention',
        confidence: 0.92,
        detailedAnalysis: {
          bloodCount: 'Complete Blood Count shows healthy parameters with optimal hemoglobin and normal white cell count.',
          metabolic: 'Glucose metabolism appears healthy with normal fasting glucose and HbA1c levels.',
          lipids: 'Lipid profile requires attention with elevated total and LDL cholesterol levels.',
          organs: 'Liver and kidney function tests within normal ranges indicating good organ health.'
        },
        createdAt: '2025-10-18T10:35:00Z'
      };

      setReport(mockReport);
      setAiInsight(mockInsight);
      setLoading(false);
    } catch (error) {
      console.error('Error loading report:', error);
      setError('Failed to load report');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initializeReport = async () => {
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

      // Load report if ID is provided
      if (reportId) {
        await loadReport(reportId);
      } else {
        setLoading(false);
        setError('No report ID provided');
      }
    };

    initializeReport();
  }, [router, reportId, loadReport]);

  const generateAiAnalysis = useCallback(async (reportFile = null) => {
    const targetReport = reportFile || report;
    if (!targetReport) return;

    try {
      setAiLoading(true);
      const token = localStorage.getItem('token');
      
      // Try backend AI analysis
      const response = await fetch('http://localhost:5001/api/ai/analyze', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fileId: targetReport._id,
          fileUrl: targetReport.fileUrl,
          reportType: targetReport.reportType,
          fileName: targetReport.fileName
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAiInsight(data.insight);
      } else {
        throw new Error('AI analysis failed');
      }
      
      setAiLoading(false);
    } catch (error) {
      console.error('Error generating AI analysis:', error);
      setAiLoading(false);
    }
  }, [report]);

  const downloadReport = () => {
    if (report?.fileUrl) {
      // For HTML files, open in new tab for better viewing
      if (report.fileName?.toLowerCase().includes('.html') || report.fileUrl?.toLowerCase().includes('.html')) {
        window.open(report.fileUrl, '_blank');
      } else {
        // For other files, trigger download
        const link = document.createElement('a');
        link.href = report.fileUrl;
        link.download = report.fileName || 'medical-report';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } else {
      alert('Report file not available for download');
    }
  };

  const shareReport = async () => {
    if (navigator.share && report) {
      try {
        await navigator.share({
          title: `Health Report - ${report.fileName}`,
          text: `View my health report analysis`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Share failed:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Report link copied to clipboard!');
    }
  };

  const getReportTypeDisplay = (type) => {
    const types = {
      blood_test: { label: 'Blood Test', icon: Activity },
      xray: { label: 'X-Ray', icon: Eye },
      mri: { label: 'MRI Scan', icon: Eye },
      ct_scan: { label: 'CT Scan', icon: Eye },
      ecg: { label: 'ECG/EKG', icon: Activity },
      ultrasound: { label: 'Ultrasound', icon: Eye },
      other: { label: 'Other Report', icon: FileText }
    };
    return types[type] || types.other;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
            <div className="relative mb-8">
              {/* Animated HealthMate Logo */}
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-xl flex items-center justify-center">
                  <HealthMateLogo size={32} className="animate-bounce" />
                </div>
              </div>            {/* Loading Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
              <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Loading Medical Report
            </h3>
            <p className="text-gray-600 mb-1">Analyzing your health data...</p>
            <p className="text-gray-500 text-sm">Loading report...</p>
            
            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-200 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-2xl">
              <AlertCircle className="h-10 w-10 text-white animate-pulse" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white animate-bounce"></div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/50 max-w-md">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-3">
              Report Not Found
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {error || 'The requested medical report could not be found. Please check the URL or contact support.'}
            </p>
            <p className="text-gray-500 text-sm mb-6">Report not available</p>
            
            <Link 
              href="/dashboard"
              className="group inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-semibold"
            >
              <ArrowLeft className="h-5 w-5 mr-2 group-hover:animate-bounce" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const reportTypeInfo = getReportTypeDisplay(report.reportType);
  const TypeIcon = reportTypeInfo.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Modern Header with Gradient */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard" 
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </Link>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <HealthMateLogo size={40} />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Medical Report Analysis
                  </h1>
                  <p className="text-sm text-gray-500 font-medium">طبی رپورٹ کا تجزیہ</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={downloadReport}
                className="group flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Download className="h-4 w-4 group-hover:animate-bounce" />
                <span className="hidden sm:inline font-medium">Download</span>
              </button>
              <button
                onClick={shareReport}
                className="group flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Share2 className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                <span className="hidden sm:inline font-medium">Share</span>
              </button>
              
              <div className="flex items-center space-x-3 px-4 py-2 bg-white rounded-xl shadow-md border border-gray-100">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">{user?.name || 'User'}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Enhanced Design */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Details - Enhanced */}
          <div className="lg:col-span-2 space-y-8">
            {/* Report Info Card - Modern Design */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                      <TypeIcon className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                      {report.fileName}
                    </h2>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span className="flex items-center bg-blue-50 px-3 py-1 rounded-full">
                        <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="font-medium">{new Date(report.uploadDate).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center bg-purple-50 px-3 py-1 rounded-full">
                        <span className="font-medium text-purple-700">{reportTypeInfo.label}</span>
                        <span className="mx-2 text-purple-400">•</span>
                        <span className="text-purple-600">{reportTypeInfo.urdu}</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold shadow-md ${
                    report.status === 'analyzed' 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                      : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                  }`}>
                    {report.status === 'analyzed' ? '✅ Analyzed' : '⏳ Processing'}
                  </span>
                  
                  {aiInsight && (
                    <div className="text-right">
                      <div className="text-xs text-gray-500 mb-1">AI Confidence</div>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-1000"
                            style={{ width: `${Math.round(aiInsight.confidence * 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-gray-700">
                          {Math.round(aiInsight.confidence * 100)}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Enhanced Notes Section */}
              {report.notes && (
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-start space-x-3">
                    <div className="p-1 bg-blue-500 rounded-full">
                      <FileText className="h-3 w-3 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 mb-1">Clinical Notes:</p>
                      <p className="text-sm text-gray-700">{report.notes}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Doctor & Hospital Info */}
              {(report.doctorName || report.hospitalName) && (
                <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {report.doctorName && (
                    <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
                      <div className="p-2 bg-emerald-500 rounded-full">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wide">Doctor</p>
                        <p className="font-bold text-gray-800">{report.doctorName}</p>
                      </div>
                    </div>
                  )}
                  {report.hospitalName && (
                    <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                      <div className="p-2 bg-blue-500 rounded-full">
                        <FileText className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Hospital</p>
                        <p className="font-bold text-gray-800">{report.hospitalName}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Enhanced Report Preview */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-400/20 to-transparent"></div>
                <div className="relative p-8">
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="relative mb-6">
                      <div className="p-6 bg-white rounded-2xl shadow-lg">
                        <FileText className="h-16 w-16 text-gray-400 mx-auto" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Medical Report Preview</h3>
                    <p className="text-sm text-gray-600 mb-1 font-medium">{report.fileName}</p>
                    <p className="text-xs text-gray-500 mb-6">طبی رپورٹ کی پیش نظارہ</p>
                    
                    <button
                      onClick={downloadReport}
                      className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-semibold"
                    >
                      <span className="flex items-center space-x-2">
                        <Download className="h-4 w-4 group-hover:animate-bounce" />
                        <span>Download Full Report</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analysis Section */}
            <AIResponsePanel 
              aiInsight={aiInsight}
              loading={aiLoading}
              onAnalyze={generateAiAnalysis}
            />
          </div>

          {/* Enhanced Sidebar */}
          <div className="space-y-8">
            {/* Report Stats - Modern Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Report Overview
                </h3>
                <p className="text-sm text-gray-500 font-medium">رپورٹ کی تفصیلات</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700 font-medium">Upload Date</span>
                  </div>
                  <span className="font-bold text-gray-800">
                    {new Date(report.uploadDate).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-700 font-medium">Report Type</span>
                  </div>
                  <span className="font-bold text-gray-800">{reportTypeInfo.label}</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
                  <div className="flex items-center space-x-3">
                    <Eye className="h-5 w-5 text-emerald-600" />
                    <span className="text-gray-700 font-medium">Status</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    report.status === 'analyzed' 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
                      : 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                  }`}>
                    {report.status === 'analyzed' ? '✅ Analyzed' : '⏳ Processing'}
                  </span>
                </div>
                
                {aiInsight && (
                  <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="p-1 bg-cyan-500 rounded-full">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                        <span className="text-gray-700 font-medium">AI Confidence</span>
                      </div>
                      <span className="font-bold text-gray-800">
                        {Math.round(aiInsight.confidence * 100)}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${Math.round(aiInsight.confidence * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced Quick Actions */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Quick Actions
                </h3>
                <p className="text-sm text-gray-500">فوری اعمال</p>
              </div>
              
              <div className="space-y-4">
                <Link
                  href="/dashboard"
                  className="group w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <TrendingUp className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">View Dashboard</span>
                </Link>
                
                <Link
                  href="/timeline"
                  className="group w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Clock className="h-5 w-5 mr-3 group-hover:animate-pulse" />
                  <span className="font-semibold">Timeline View</span>
                </Link>
                
                <Link
                  href="/upload-report"
                  className="group w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <FileText className="h-5 w-5 mr-3 group-hover:rotate-12 transition-transform" />
                  <span className="font-semibold">Upload New Report</span>
                </Link>
              </div>
            </div>

            {/* Enhanced Help Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>
              
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                    <HealthMateLogo size={24} className="filter brightness-0 invert" />
                  </div>
                  <h3 className="text-xl font-bold">Need Help?</h3>
                </div>
                
                <p className="text-white/90 mb-3 leading-relaxed">
                  Have questions about your report or AI analysis? Our expert medical team is here to help.
                </p>
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                  رپورٹ کے بارے میں سوال؟ ہماری ماہر میڈیکل ٹیم یہاں مدد کے لیے ہے۔
                </p>
                
                <button className="group w-full px-6 py-4 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-300 border border-white/30 hover:scale-105 font-semibold">
                  <span className="flex items-center justify-center space-x-2">
                    <User className="h-5 w-5 group-hover:animate-bounce" />
                    <span>Contact Support 24/7</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}