'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import AIResponsePanel from '../../components/AIResponsePanel';
import { 
  Heart, 
  ArrowLeft,
  User,
  Calendar,
  FileText,
  Download,
  Share2,
  Bot,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Stethoscope,
  Activity,
  TrendingUp,
  Shield,
  Lightbulb
} from 'lucide-react';

function ViewReportContent() {
  const [user, setUser] = useState(null);
  const [report, setReport] = useState(null);
  const [aiInsight, setAiInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();
  const reportId = searchParams.get('id');

  const loadReport = useCallback(async (id) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      // Fetch report from backend
      const reportResponse = await fetch(`http://localhost:5001/api/files/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!reportResponse.ok) {
        throw new Error('Failed to fetch report');
      }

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
        // If no existing insight, generate one automatically
        generateAiAnalysis(reportData.file);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading report:', error);
      setError('Failed to load report');
      setLoading(false);
    }
  }, [generateAiAnalysis]);

  const generateAiAnalysis = useCallback(async (reportFile = null) => {
    const targetReport = reportFile || report;
    if (!targetReport) return;

    try {
      setAiLoading(true);
      const token = localStorage.getItem('token');
      
      // Call backend AI analysis endpoint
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

      if (!response.ok) {
        throw new Error('Failed to generate AI analysis');
      }

      const data = await response.json();
      setAiInsight(data.insight);
      setAiLoading(false);

    } catch (error) {
      console.error('Error generating AI analysis:', error);
      setAiLoading(false);
      // Set a fallback message
      setAiInsight({
        summary: 'Analysis temporarily unavailable',
        keyFindings: ['Please try again later or contact support'],
        recommendations: ['Ensure your internet connection is stable'],
        riskFactors: [],
        urgencyLevel: 'routine',
        confidence: 0.0
      });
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

    // Load report if ID is provided
    if (reportId) {
      loadReport(reportId);
    } else {
      setLoading(false);
      setError('No report ID provided');
    }
  }, [router, reportId, loadReport]);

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
      // Fallback - copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Report link copied to clipboard!');
    }
  };

  const getUrgencyColor = (level) => {
    switch (level) {
      case 'urgent': return 'text-red-600 bg-red-50';
      case 'attention': return 'text-orange-600 bg-orange-50';
      case 'routine': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading report...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Report Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The requested report could not be found.'}</p>
          <Link 
            href="/dashboard"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const reportTypeInfo = getReportTypeDisplay(report.reportType);
  const TypeIcon = reportTypeInfo.icon;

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
              <Heart className="h-8 w-8 text-red-500" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">View Report</h1>
                <p className="text-sm text-gray-500">View Report</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={downloadReport}
                className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
              <button
                onClick={shareReport}
                className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">Share</span>
              </button>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-gray-700">{user?.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Report Info Card */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <TypeIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{report.fileName}</h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(report.uploadDate).toLocaleDateString()}
                      </span>
                      <span>
                        {reportTypeInfo.label} - {reportTypeInfo.urdu}
                      </span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  report.status === 'analyzed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {report.status === 'analyzed' ? 'Analyzed' : 'Processing'}
                </span>
              </div>

              {report.notes && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Notes:</strong> {report.notes}
                  </p>
                </div>
              )}

              {/* Report Preview */}
              <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Report Preview</p>
                    <p className="text-sm text-gray-500">
                      {report.fileName}
                    </p>
                    <button
                      onClick={downloadReport}
                      className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Download Full Report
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Report Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Details</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Upload Date</span>
                  <span className="font-medium">
                    {new Date(report.uploadDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Report Type</span>
                  <span className="font-medium">{reportTypeInfo.label}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    report.status === 'analyzed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.status === 'analyzed' ? 'Analyzed' : 'Processing'}
                  </span>
                </div>
                {aiInsight && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">AI Confidence</span>
                    <span className="font-medium">
                      {Math.round(aiInsight.confidence * 100)}%
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/dashboard"
                  className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Dashboard
                </Link>
                <Link
                  href="/timeline"
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Timeline View
                </Link>
                <Link
                  href="/upload-report"
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Upload New Report
                </Link>
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Have questions about your report or AI analysis? Our support team is here to help.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Questions about your report? Our team is here to help.
              </p>
              <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ViewReport() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading report...</p>
        </div>
      </div>
    }>
      <ViewReportContent />
    </Suspense>
  );
}