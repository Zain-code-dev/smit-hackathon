'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity,
  Heart,
  Brain,
  Star,
  AlertCircle,
  CheckCircle,
  Target,
  Calendar,
  Award,
  Zap
} from 'lucide-react';

export default function HealthAnalytics() {
  const [analyticsData, setAnalyticsData] = useState({
    healthScore: 0,
    trends: {},
    insights: [],
    recommendations: [],
    riskFactors: [],
    achievements: []
  });
  
  const [timeRange, setTimeRange] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('overall');

  useEffect(() => {
    // Mock health data - in real app, this would come from actual user data
    const mockData = {
      week: {
        healthScore: 78,
        vitals: {
          bloodPressure: [120, 118, 122, 119, 121, 117, 120],
          heartRate: [72, 75, 70, 74, 73, 71, 72],
          weight: [70, 69.8, 70.2, 70, 69.9, 70.1, 70],
          sleep: [7, 6.5, 8, 7.5, 6, 7, 8]
        },
        lifestyle: {
          water: [6, 8, 7, 9, 6, 8, 7],
          exercise: [30, 45, 0, 60, 30, 45, 30],
          calories: [1800, 2200, 1900, 2100, 1850, 2000, 1950]
        }
      },
      month: {
        healthScore: 82,
        improvements: ['Blood Pressure', 'Sleep Quality', 'Exercise Consistency'],
        concerns: ['Weight Fluctuation', 'Water Intake']
      }
    };

    // Simulate analytics calculation
    const calculateAnalytics = () => {
      const data = mockData[timeRange];
      
      const insights = [
        {
          id: 1,
          type: 'positive',
          title: 'Blood Pressure Improving',
          description: 'Your blood pressure has been stable and within normal range for the past week.',
          urdu: 'آپ کا بلڈ پریشر پچھلے ہفتے سے بہتر اور نارمل رینج میں ہے۔',
          icon: Heart,
          color: 'text-green-600 bg-green-100'
        },
        {
          id: 2,
          type: 'warning',
          title: 'Increase Water Intake',
          description: 'You\'re drinking less water than recommended. Try to reach 8 glasses daily.',
          urdu: 'آپ تجویز کردہ سے کم پانی پی رہے ہیں۔ روزانہ 8 گلاس پانی پینے کی کوشش کریں۔',
          icon: AlertCircle,
          color: 'text-yellow-600 bg-yellow-100'
        },
        {
          id: 3,
          type: 'positive',
          title: 'Great Exercise Consistency',
          description: 'You\'ve maintained regular exercise routine this week. Keep it up!',
          urdu: 'آپ نے اس ہفتے باقاعدگی سے ورزش کی ہے۔ جاری رکھیں!',
          icon: Activity,
          color: 'text-blue-600 bg-blue-100'
        }
      ];

      const recommendations = [
        {
          id: 1,
          title: 'Morning Walk',
          description: 'Add a 20-minute morning walk to boost your daily activity.',
          urdu: 'اپنی روزانہ سرگرمی بڑھانے کے لیے 20 منٹ کی صبح کی سیر شامل کریں۔',
          priority: 'high'
        },
        {
          id: 2,
          title: 'Sleep Schedule',
          description: 'Try to maintain consistent sleep and wake times.',
          urdu: 'مستقل نیند اور بیداری کا وقت برقرار رکھنے کی کوشش کریں۔',
          priority: 'medium'
        },
        {
          id: 3,
          title: 'Balanced Diet',
          description: 'Include more vegetables and fruits in your daily meals.',
          urdu: 'اپنے روزانہ کھانے میں زیادہ سبزیاں اور پھل شامل کریں۔',
          priority: 'medium'
        }
      ];

      const achievements = [
        {
          id: 1,
          title: '7-Day Streak',
          description: 'Completed health tracking for 7 consecutive days',
          urdu: '7 دن مسلسل صحت کی نگرانی',
          icon: Award,
          earned: true
        },
        {
          id: 2,
          title: 'Exercise Champion',
          description: 'Achieved weekly exercise goal',
          urdu: 'ہفتہ وار ورزش کا ہدف حاصل کیا',
          icon: Activity,
          earned: true
        },
        {
          id: 3,
          title: 'Hydration Hero',
          description: 'Reach daily water goal for 5 days',
          urdu: '5 دن تک روزانہ پانی کا ہدف حاصل کریں',
          icon: Zap,
          earned: false
        }
      ];

      setAnalyticsData({
        healthScore: data.healthScore,
        insights,
        recommendations,
        achievements
      });
    };

    calculateAnalytics();
  }, [timeRange]);

  const getHealthScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthScoreLabel = (score) => {
    if (score >= 80) return 'Excellent / بہترین';
    if (score >= 60) return 'Good / اچھا';
    return 'Needs Improvement / بہتری کی ضرورت';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-purple-100 rounded-lg">
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Health Analytics</h2>
            <p className="text-gray-600">صحت کا تجزیہ</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          >
            <option value="week">This Week / یہ ہفتہ</option>
            <option value="month">This Month / یہ مہینہ</option>
            <option value="year">This Year / یہ سال</option>
          </select>
        </div>
      </div>

      {/* Health Score */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Overall Health Score</h3>
            <p className="text-purple-100">مجموعی صحت کا اسکور</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{analyticsData.healthScore}</div>
            <div className="text-sm opacity-90">{getHealthScoreLabel(analyticsData.healthScore)}</div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="w-full bg-white bg-opacity-30 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${analyticsData.healthScore}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <Heart className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">120/80</div>
              <div className="text-sm text-gray-600">Blood Pressure</div>
            </div>
          </div>
          <div className="mt-2 flex items-center text-green-600 text-sm">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Stable</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Activity className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">72 BPM</div>
              <div className="text-sm text-gray-600">Heart Rate</div>
            </div>
          </div>
          <div className="mt-2 flex items-center text-green-600 text-sm">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Normal</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">70 kg</div>
              <div className="text-sm text-gray-600">Weight</div>
            </div>
          </div>
          <div className="mt-2 flex items-center text-yellow-600 text-sm">
            <TrendingDown className="h-4 w-4 mr-1" />
            <span>-0.2 kg</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Brain className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-lg font-bold text-gray-900">7.2 hrs</div>
              <div className="text-sm text-gray-600">Avg Sleep</div>
            </div>
          </div>
          <div className="mt-2 flex items-center text-green-600 text-sm">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Good</span>
          </div>
        </div>
      </div>

      {/* Health Insights */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Brain className="h-6 w-6 text-purple-600" />
          <h3 className="text-xl font-bold text-gray-900">Health Insights</h3>
          <span className="text-gray-600">صحت کی بصیرت</span>
        </div>

        <div className="space-y-4">
          {analyticsData.insights.map((insight) => {
            const IconComponent = insight.icon;
            return (
              <div key={insight.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${insight.color}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{insight.title}</h4>
                    <p className="text-gray-700 mb-2">{insight.description}</p>
                    <p className="text-sm text-gray-600 italic">{insight.urdu}</p>
                  </div>
                  {insight.type === 'positive' && (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  )}
                  {insight.type === 'warning' && (
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Target className="h-6 w-6 text-blue-600" />
          <h3 className="text-xl font-bold text-gray-900">Recommendations</h3>
          <span className="text-gray-600">تجاویز</span>
        </div>

        <div className="space-y-4">
          {analyticsData.recommendations.map((rec) => (
            <div key={rec.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{rec.description}</p>
                  <p className="text-sm text-gray-600 italic">{rec.urdu}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Award className="h-6 w-6 text-yellow-600" />
          <h3 className="text-xl font-bold text-gray-900">Achievements</h3>
          <span className="text-gray-600">کامیابیاں</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analyticsData.achievements.map((achievement) => {
            const IconComponent = achievement.icon;
            return (
              <div key={achievement.id} className={`border-2 rounded-lg p-4 text-center ${
                achievement.earned 
                  ? 'border-yellow-300 bg-yellow-50' 
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}>
                <div className={`inline-flex p-3 rounded-full mb-3 ${
                  achievement.earned ? 'bg-yellow-100' : 'bg-gray-200'
                }`}>
                  <IconComponent className={`h-6 w-6 ${
                    achievement.earned ? 'text-yellow-600' : 'text-gray-400'
                  }`} />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{achievement.title}</h4>
                <p className="text-sm text-gray-700 mb-1">{achievement.description}</p>
                <p className="text-xs text-gray-600 italic">{achievement.urdu}</p>
                {achievement.earned && (
                  <div className="mt-2">
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                      ✓ Earned
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Progress Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <BarChart3 className="h-6 w-6 text-green-600" />
          <h3 className="text-xl font-bold text-gray-900">Weekly Progress</h3>
          <span className="text-gray-600">ہفتہ وار پیش قدمی</span>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
            <div key={day} className="text-center">
              <div className="text-xs text-gray-600 mb-2">{day}</div>
              <div className="bg-gray-200 rounded-lg h-20 flex items-end justify-center p-1">
                <div 
                  className="bg-gradient-to-t from-green-500 to-green-400 rounded w-full"
                  style={{ height: `${Math.random() * 80 + 20}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center text-sm text-gray-600">
          Daily health activity levels / روزانہ صحت کی سرگرمی کی سطح
        </div>
      </div>
    </div>
  );
}