import React from 'react';
import { Award, BookOpen, Clock, TrendingUp, Users, Video, Star, Target, Calendar, Bell } from 'lucide-react';

interface DashboardProps {
  user: any;
  language: string;
}

const Dashboard: React.FC<DashboardProps> = ({ user, language }) => {
  const translations = {
    ar: {
      welcome: `مرحباً، ${user.name}`,
      dashboard: 'لوحة التحكم',
      achievements: 'الإنجازات',
      progress: 'التقدم',
      courses: 'الدورات',
      liveClasses: 'الحصص المباشرة',
      points: 'النقاط',
      level: 'المستوى',
      nextClass: 'الحصة القادمة',
      recentActivity: 'النشاط الأخير',
      leaderboard: 'لوحة الشرف',
      weeklyGoal: 'الهدف الأسبوعي',
      completedCourses: 'الدورات المكتملة',
      upcomingTests: 'الاختبارات القادمة'
    },
    en: {
      welcome: `Welcome, ${user.name}`,
      dashboard: 'Dashboard',
      achievements: 'Achievements',
      progress: 'Progress',
      courses: 'Courses',
      liveClasses: 'Live Classes',
      points: 'Points',
      level: 'Level',
      nextClass: 'Next Class',
      recentActivity: 'Recent Activity',
      leaderboard: 'Leaderboard',
      weeklyGoal: 'Weekly Goal',
      completedCourses: 'Completed Courses',
      upcomingTests: 'Upcoming Tests'
    }
  };

  const t = translations[language as keyof typeof translations];

  const stats = [
    { label: t.courses, value: '12', icon: BookOpen, color: 'blue' },
    { label: t.liveClasses, value: '5', icon: Video, color: 'green' },
    { label: t.points, value: user.points, icon: Star, color: 'yellow' },
    { label: t.achievements, value: user.achievements.length, icon: Award, color: 'purple' }
  ];

  const recentActivities = [
    { type: 'course', title: 'الرياضيات المتقدمة', time: '2 ساعة', icon: BookOpen },
    { type: 'test', title: 'اختبار الفيزياء', time: '4 ساعات', icon: Target },
    { type: 'class', title: 'حصة الكيمياء المباشرة', time: 'أمس', icon: Video },
    { type: 'achievement', title: 'حصلت على شارة التميز', time: 'أمس', icon: Award }
  ];

  const upcomingClasses = [
    { subject: 'الرياضيات', time: '10:00 ص', teacher: 'أ. سارة أحمد' },
    { subject: 'الفيزياء', time: '2:00 م', teacher: 'أ. محمد علي' },
    { subject: 'الكيمياء', time: '4:00 م', teacher: 'أ. فاطمة محمد' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t.welcome}</h1>
          <p className="text-gray-600 mt-1">استمر في رحلتك التعليمية</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{user.points}</div>
            <div className="text-sm text-gray-500">{t.points}</div>
          </div>
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {user.level.charAt(0)}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">{t.progress}</h3>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>الرياضيات</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>الفيزياء</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>الكيمياء</span>
                <span>90%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.achievements}</h3>
          <div className="space-y-3">
            {user.achievements.map((achievement: string, index: number) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <Award className="h-5 w-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-900">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.recentActivity}</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <activity.icon className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Classes */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t.nextClass}</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((class_item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <p className="text-sm font-medium text-gray-900">{class_item.subject}</p>
                  <p className="text-xs text-gray-500">{class_item.teacher}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-blue-600 text-sm font-medium">
                    <Clock className="h-4 w-4 mr-1" />
                    {class_item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;