import React, { useState } from 'react';
import { BarChart, TrendingUp, Users, BookOpen, Award, Calendar, Download, Eye, Clock } from 'lucide-react';

interface AnalyticsProps {
  user: any;
  language: string;
}

const Analytics: React.FC<AnalyticsProps> = ({ user, language }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const translations = {
    ar: {
      analytics: 'تحليلات ومتابعة الأداء',
      overview: 'نظرة عامة',
      performance: 'الأداء الأكاديمي',
      activity: 'النشاط',
      progress: 'التقدم',
      week: 'هذا الأسبوع',
      month: 'هذا الشهر',
      semester: 'هذا الفصل',
      studyTime: 'وقت الدراسة',
      completionRate: 'معدل الإنجاز',
      averageScore: 'متوسط النتائج',
      coursesCompleted: 'الدورات المكتملة',
      hoursStudied: 'ساعات الدراسة',
      testsCompleted: 'الاختبارات المكتملة',
      achievements: 'الإنجازات',
      weakAreas: 'المجالات التي تحتاج تحسين',
      strongAreas: 'نقاط القوة',
      recommendations: 'التوصيات',
      exportReport: 'تصدير التقرير'
    },
    en: {
      analytics: 'Analytics & Performance Tracking',
      overview: 'Overview',
      performance: 'Academic Performance',
      activity: 'Activity',
      progress: 'Progress',
      week: 'This Week',
      month: 'This Month',
      semester: 'This Semester',
      studyTime: 'Study Time',
      completionRate: 'Completion Rate',
      averageScore: 'Average Score',
      coursesCompleted: 'Courses Completed',
      hoursStudied: 'Hours Studied',
      testsCompleted: 'Tests Completed',
      achievements: 'Achievements',
      weakAreas: 'Areas for Improvement',
      strongAreas: 'Strong Areas',
      recommendations: 'Recommendations',
      exportReport: 'Export Report'
    }
  };

  const t = translations[language as keyof typeof translations];

  const overviewStats = [
    {
      label: t.studyTime,
      value: '24',
      unit: 'ساعة',
      change: '+12%',
      trend: 'up',
      icon: Clock,
      color: 'blue'
    },
    {
      label: t.completionRate,
      value: '87',
      unit: '%',
      change: '+5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green'
    },
    {
      label: t.averageScore,
      value: '85',
      unit: '%',
      change: '+3%',
      trend: 'up',
      icon: Award,
      color: 'yellow'
    },
    {
      label: t.coursesCompleted,
      value: '12',
      unit: 'دورة',
      change: '+2',
      trend: 'up',
      icon: BookOpen,
      color: 'purple'
    }
  ];

  const subjectPerformance = [
    { subject: 'الرياضيات', score: 92, progress: 85, color: 'blue' },
    { subject: 'الفيزياء', score: 88, progress: 78, color: 'green' },
    { subject: 'الكيمياء', score: 85, progress: 82, color: 'yellow' },
    { subject: 'الأحياء', score: 79, progress: 65, color: 'red' },
    { subject: 'التاريخ', score: 94, progress: 90, color: 'purple' }
  ];

  const weeklyActivity = [
    { day: 'السبت', hours: 3.5 },
    { day: 'الأحد', hours: 2.8 },
    { day: 'الاثنين', hours: 4.2 },
    { day: 'الثلاثاء', hours: 3.1 },
    { day: 'الأربعاء', hours: 3.8 },
    { day: 'الخميس', hours: 4.5 },
    { day: 'الجمعة', hours: 2.2 }
  ];

  const recentAchievements = [
    { title: 'شارة التميز في الرياضيات', date: '2024-01-15', type: 'excellence' },
    { title: 'إتمام 10 اختبارات', date: '2024-01-12', type: 'milestone' },
    { title: 'المشاركة الفعالة', date: '2024-01-10', type: 'participation' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t.analytics}</h1>
          <p className="text-gray-600 mt-1">تتبع تقدمك الأكاديمي وأدائك التعليمي</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">{t.week}</option>
            <option value="month">{t.month}</option>
            <option value="semester">{t.semester}</option>
          </select>
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="h-4 w-4 mr-2" />
            {t.exportReport}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: t.overview },
            { id: 'performance', label: t.performance },
            { id: 'activity', label: t.activity },
            { id: 'progress', label: t.progress }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {overviewStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className="h-4 w-4 mr-1" />
                    {stat.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                    <span className="text-sm text-gray-500 ml-1">{stat.unit}</span>
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">النشاط الأسبوعي</h3>
              <div className="space-y-4">
                {weeklyActivity.map((day, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 w-16">{day.day}</span>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(day.hours / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-12">
                      {day.hours}س
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Achievements */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">{t.achievements}</h3>
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                      <Award className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                      <p className="text-xs text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          {/* Subject Performance */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">الأداء حسب المادة</h3>
            <div className="space-y-6">
              {subjectPerformance.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{subject.subject}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">التقدم: {subject.progress}%</span>
                      <span className={`text-sm font-medium ${
                        subject.score >= 90 ? 'text-green-600' :
                        subject.score >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {subject.score}%
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`bg-${subject.color}-600 h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${subject.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-green-600">{t.strongAreas}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-900">حل المعادلات</span>
                  <span className="text-green-600 font-medium">94%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-900">التفاضل والتكامل</span>
                  <span className="text-green-600 font-medium">91%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-900">الهندسة التحليلية</span>
                  <span className="text-green-600 font-medium">89%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-red-600">{t.weakAreas}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-gray-900">الإحصاء</span>
                  <span className="text-red-600 font-medium">67%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-gray-900">المتسلسلات</span>
                  <span className="text-red-600 font-medium">72%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-gray-900">الاحتماليات</span>
                  <span className="text-red-600 font-medium">75%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">{t.recommendations}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">مراجعة الإحصاء</h4>
                <p className="text-sm text-gray-600">يُنصح بمراجعة مفاهيم الإحصاء الأساسية وحل المزيد من التمارين</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">تعزيز المتسلسلات</h4>
                <p className="text-sm text-gray-600">التركيز على فهم خصائص المتسلسلات والتدرب على أنواعها المختلفة</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === 'activity' && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">سجل النشاط التفصيلي</h3>
          <div className="space-y-4">
            {[
              { activity: 'أكمل درس الجبر الخطي', time: '2 ساعة', date: 'اليوم 10:30 ص' },
              { activity: 'حل اختبار الهندسة', time: '45 دقيقة', date: 'أمس 3:15 م' },
              { activity: 'مشاهدة فيديو الفيزياء', time: '30 دقيقة', date: 'أمس 2:00 م' },
              { activity: 'مشاركة في منتدى النقاش', time: '15 دقيقة', date: '2024-01-15' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{item.activity}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-blue-600">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;