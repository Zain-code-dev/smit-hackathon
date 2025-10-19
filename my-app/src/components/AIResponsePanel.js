'use client';

import { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Brain, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Lightbulb,
  Shield,
  TrendingUp,
  Activity,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Share2
} from 'lucide-react';

export default function AIResponsePanel({ aiInsight, loading, onAnalyze }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copiedSection, setCopiedSection] = useState(null);

  const copyToClipboard = async (text, section) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getUrgencyConfig = (level) => {
    switch (level) {
      case 'urgent':
        return {
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200',
          icon: AlertTriangle,
          label: 'Urgent Attention',
          englishLabel: 'Urgent Attention Required'
        };
      case 'attention':
        return {
          color: 'text-orange-600',
          bg: 'bg-orange-50',
          border: 'border-orange-200',
          icon: Clock,
          label: 'Needs Attention',
          englishLabel: 'Needs Attention'
        };
      case 'routine':
        return {
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: CheckCircle2,
          label: 'Routine Follow-up',
          englishLabel: 'Routine Follow-up'
        };
      default:
        return {
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          icon: Clock,
          label: 'Under Review',
          englishLabel: 'Under Review'
        };
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white bg-opacity-20 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI Medical Analysis</h3>
              <p className="text-purple-100 text-sm">AI Medical Report Analysis</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600"></div>
              <Bot className="absolute inset-0 m-auto h-6 w-6 text-purple-600" />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-gray-900 mb-2">Analyzing Your Medical Report</p>
              <p className="text-gray-600 mb-4">AI is carefully reviewing your health data...</p>
              <p className="text-sm text-purple-600 font-medium">Your medical report is being analyzed...</p>
            </div>
            <div className="w-full max-w-md bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full animate-pulse" style={{width: '65%'}}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!aiInsight) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Medical Analysis</h3>
                <p className="text-purple-100 text-sm">AI Medical Report Analysis</p>
              </div>
            </div>
            <button
              onClick={onAnalyze}
              className="flex items-center space-x-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-all duration-200"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generate Analysis</span>
            </button>
          </div>
        </div>

        <div className="p-8 text-center">
          <Bot className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready to Analyze</h4>
          <p className="text-gray-600 mb-4">
            Get AI-powered insights and recommendations for your medical report
          </p>
        </div>
      </div>
    );
  }

  const urgencyConfig = getUrgencyConfig(aiInsight.urgencyLevel);
  const UrgencyIcon = urgencyConfig.icon;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white bg-opacity-20 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">AI Medical Analysis</h3>
              <p className="text-purple-100 text-sm">AI Medical Report Analysis</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <p className="text-white text-sm">Confidence</p>
              <p className="text-purple-100 text-xs">{Math.round(aiInsight.confidence * 100)}% Confidence</p>
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all"
            >
              {isExpanded ? (
                <ChevronUp className="h-5 w-5 text-white" />
              ) : (
                <ChevronDown className="h-5 w-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Urgency Status */}
          <div className={`p-4 rounded-lg border-l-4 ${urgencyConfig.bg} ${urgencyConfig.border}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <UrgencyIcon className={`h-5 w-5 ${urgencyConfig.color}`} />
                <div>
                  <h4 className={`font-semibold ${urgencyConfig.color}`}>
                    {urgencyConfig.englishLabel}
                  </h4>
                  <p className="text-sm text-gray-600">{urgencyConfig.label}</p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(urgencyConfig.englishLabel, 'urgency')}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {copiedSection === 'urgency' ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <Activity className="h-5 w-5 text-blue-600 mr-2" />
                Health Summary
              </h4>
              <button
                onClick={() => copyToClipboard(aiInsight.summary, 'summary')}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {copiedSection === 'summary' ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
              <p className="text-black font-medium">{aiInsight.summary}</p>
            </div>
          </div>

          {/* Key Findings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                Key Findings
              </h4>
              <button
                onClick={() => copyToClipboard(aiInsight.keyFindings.join('\n'), 'findings')}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {copiedSection === 'findings' ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
            <div className="space-y-2">
              {aiInsight.keyFindings?.map((finding, index) => (
                <div key={index} className="bg-green-50 p-3 rounded-lg border-l-4 border-green-400">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-black">{finding}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <Lightbulb className="h-5 w-5 text-yellow-600 mr-2" />
                Recommendations
              </h4>
              <button
                onClick={() => copyToClipboard(aiInsight.recommendations.join('\n'), 'recommendations')}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {copiedSection === 'recommendations' ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
            <div className="space-y-2">
              {aiInsight.recommendations?.map((recommendation, index) => (
                <div key={index} className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-400">
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-4 w-4 text-yellow-600 flex-shrink-0 mt-1" />
                    <p className="text-black">{recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Factors */}
          {aiInsight.riskFactors && aiInsight.riskFactors.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900 flex items-center">
                  <Shield className="h-5 w-5 text-orange-600 mr-2" />
                  Risk Factors
                </h4>
                <button
                  onClick={() => copyToClipboard(aiInsight.riskFactors.join('\n'), 'risks')}
                  className="p-1 hover:bg-gray-200 rounded"
                >
                  {copiedSection === 'risks' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4 text-gray-500" />
                  )}
                </button>
              </div>
              <div className="space-y-2">
                {aiInsight.riskFactors.map((risk, index) => (
                  <div key={index} className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-400">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-4 w-4 text-orange-600 flex-shrink-0 mt-1" />
                      <p className="text-black">{risk}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => copyToClipboard(`
Health Summary: ${aiInsight.summary}

Key Findings:
${aiInsight.keyFindings?.join('\n')}

Recommendations:
${aiInsight.recommendations?.join('\n')}

${aiInsight.riskFactors?.length ? `Risk Factors:\n${aiInsight.riskFactors.join('\n')}` : ''}
                `.trim(), 'full')}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {copiedSection === 'full' ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>Copy Full Report</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                <Share2 className="h-4 w-4" />
                <span>Share Report</span>
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-gray-700 font-medium mb-1">Medical Disclaimer:</p>
                <p className="text-black">
                  This AI analysis is for informational purposes only and should not replace professional medical advice. 
                  Always consult with your healthcare provider for proper medical diagnosis and treatment.
                </p>
                <p className="text-black mt-2 font-medium">
                  This AI analysis is for informational purposes only. Always consult your doctor.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}