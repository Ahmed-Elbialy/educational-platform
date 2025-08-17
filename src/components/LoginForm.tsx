import React, { useState } from 'react';
import { BookOpen, User, Lock, Globe, GraduationCap } from 'lucide-react';

interface LoginFormProps {
  onLogin: (user: any) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, language, setLanguage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('student');

  const translations = {
    ar: {
      title: 'منصة أحمد البيلي التعليمية',
      subtitle: 'تكنولوجيا التعليم المتطورة',
      welcomeTitle: 'مرحباً بك في منصة التعلم الذكي',
      welcomeSubtitle: 'منصة شاملة تجمع بين التكنولوجيا الحديثة والتعليم التفاعلي',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      login: 'تسجيل الدخول',
      student: 'طالب',
      teacher: 'معلم',
      admin: 'إدارة',
      selectRole: 'اختر نوع المستخدم',
      features: {
        virtual: 'فصول افتراضية تفاعلية',
        library: 'مكتبة رقمية شاملة',
        ai: 'ذكاء اصطناعي متقدم',
        analytics: 'تحليلات وتقارير مفصلة'
      }
    },
    en: {
      title: 'Ahmed Al-Bayli Educational Platform',
      subtitle: 'Advanced Educational Technology',
      welcomeTitle: 'Welcome to Smart Learning Platform',
      welcomeSubtitle: 'A comprehensive platform combining modern technology with interactive education',
      email: 'Email Address',
      password: 'Password',
      login: 'Sign In',
      student: 'Student',
      teacher: 'Teacher',
      admin: 'Administrator',
      selectRole: 'Select User Type',
      features: {
        virtual: 'Interactive Virtual Classrooms',
        library: 'Comprehensive Digital Library',
        ai: 'Advanced Artificial Intelligence',
        analytics: 'Detailed Analytics & Reports'
      }
    }
  };

  const t = translations[language as keyof typeof translations];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    onLogin({
      id: 1,
      name: userType === 'teacher' ? 'أحمد البيلي' : 'محمد علي',
      email,
      type: userType,
      achievements: ['شارة التميز', 'شارة الاجتهاد', 'شارة التفاعل'],
      points: 2500,
      level: userType === 'teacher' ? 'Expert' : 'Advanced'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Welcome Section */}
        <div className="text-center lg:text-right space-y-6">
          <div className="flex items-center justify-center lg:justify-start space-x-3">
            <div className="bg-blue-600 p-3 rounded-full">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
              <p className="text-blue-600 font-medium">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">{t.welcomeTitle}</h2>
            <p className="text-gray-600 text-lg leading-relaxed">{t.welcomeSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="bg-white p-4 rounded-xl shadow-md border border-blue-100">
              <BookOpen className="h-8 w-8 text-blue-600 mb-2" />
              <h3 className="font-semibold text-gray-800">{t.features.virtual}</h3>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md border border-green-100">
              <BookOpen className="h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-semibold text-gray-800">{t.features.library}</h3>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md border border-purple-100">
              <BookOpen className="h-8 w-8 text-purple-600 mb-2" />
              <h3 className="font-semibold text-gray-800">{t.features.ai}</h3>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md border border-orange-100">
              <BookOpen className="h-8 w-8 text-orange-600 mb-2" />
              <h3 className="font-semibold text-gray-800">{t.features.analytics}</h3>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-800">تسجيل الدخول</span>
            </div>
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
            >
              <Globe className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.selectRole}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['student', 'teacher', 'admin'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setUserType(type)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      userType === type
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <User className="h-4 w-4 mx-auto mb-1" />
                    <span className="text-sm font-medium">
                      {t[type as keyof typeof t] as string}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="user@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-[1.02]"
            >
              {t.login}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;