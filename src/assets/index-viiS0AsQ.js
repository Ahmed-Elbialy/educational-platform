import React, { useState } from 'react';
import {
    BookOpen, Users, Video, BarChart3, MessageSquare, Award, Settings, Globe, Bell, Menu, X,
    GraduationCap, User, Lock, Star, TrendingUp, Target, Calendar, Clock, Mic, MicOff, VideoOff,
    Share, Hand, Phone, Search, Filter, Play, FileText, Download, Eye, CheckCircle, AlertCircle,
    Trophy, Pin, ThumbsUp, MessageCircle, Plus, Bot, Send, Minimize2, Maximize2
} from 'lucide-react';

// ==================================================================
// Component: LoginForm
// (في الواقع، يجب أن يكون هذا في ملف: src/components/LoginForm.tsx)
// ==================================================================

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
            title: "منصة أحمد البيلي التعليمية",
            subtitle: "تكنولوجيا التعليم المتطورة",
            welcomeTitle: "مرحباً بك في منصة التعلم الذكي",
            welcomeSubtitle: "منصة شاملة تجمع بين التكنولوجيا الحديثة والتعليم التفاعلي",
            email: "البريد الإلكتروني",
            password: "كلمة المرور",
            login: "تسجيل الدخول",
            student: "طالب",
            teacher: "معلم",
            admin: "إدارة",
            selectRole: "اختر نوع المستخدم",
            features: { virtual: "فصول افتراضية تفاعلية", library: "مكتبة رقمية شاملة", ai: "ذكاء اصطناعي متقدم", analytics: "تحليلات وتقارير مفصلة" }
        },
        en: {
            title: "Ahmed Al-Bayli Educational Platform",
            subtitle: "Advanced Educational Technology",
            welcomeTitle: "Welcome to Smart Learning Platform",
            welcomeSubtitle: "A comprehensive platform combining modern technology with interactive education",
            email: "Email Address",
            password: "Password",
            login: "Sign In",
            student: "Student",
            teacher: "Teacher",
            admin: "Administrator",
            selectRole: "Select User Type",
            features: { virtual: "Interactive Virtual Classrooms", library: "Comprehensive Digital Library", ai: "Advanced Artificial Intelligence", analytics: "Detailed Analytics & Reports" }
        }
    };

    const t = translations[language as keyof typeof translations];

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin({
            id: 1,
            name: userType === "teacher" ? "أحمد البيلي" : "محمد علي",
            email: email,
            type: userType,
            achievements: ["شارة التميز", "شارة الاجتهاد", "شارة التفاعل"],
            points: 2500,
            level: userType === "teacher" ? "Expert" : "Advanced"
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4" dir={language === "ar" ? "rtl" : "ltr"}>
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* ... (بقية كود JSX الخاص بـ LoginForm) ... */}
            </div>
        </div>
    );
};


// ==================================================================
// Component: Dashboard
// (في الواقع، يجب أن يكون هذا في ملف: src/components/Dashboard.tsx)
// ==================================================================

interface DashboardProps {
    user: any;
    language: string;
}

const Dashboard: React.FC<DashboardProps> = ({ user, language }) => {
    const translations = {
        ar: {
            welcome: `مرحباً، ${user.name}`,
            // ... (بقية الترجمات)
        },
        en: {
            welcome: `Welcome, ${user.name}`,
            // ... (بقية الترجمات)
        }
    };
    const t = translations[language as keyof typeof translations];
    
    // ... (بقية منطق وبيانات Dashboard)

    return (
        <div className="space-y-6">
            {/* ... (كل كود JSX الخاص بـ Dashboard) ... */}
        </div>
    );
};


// ... (سيتم تكرار نفس النمط لبقية المكونات: VirtualClassroom, DigitalLibrary, etc.)


// ==================================================================
// Component: App (المكون الرئيسي)
// (هذا هو المكون الرئيسي الذي سيجمع كل شيء)
// ==================================================================

function App() {
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [currentView, setCurrentView] = useState('dashboard');
    const [language, setLanguage] = useState('ar');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const translations = {
        ar: {
            title: "منصة أحمد البيلي التعليمية",
            dashboard: "لوحة التحكم",
            classroom: "الفصول الافتراضية",
            library: "المكتبة الرقمية",
            tests: "الاختبارات",
            forums: "المنتديات",
            analytics: "التحليلات",
        },
        en: {
            title: "Ahmed Al-Bayli Educational Platform",
            dashboard: "Dashboard",
            classroom: "Virtual Classroom",
            library: "Digital Library",
            tests: "Tests",
            forums: "Forums",
            analytics: "Analytics",
        }
    };

    const t = translations[language as keyof typeof translations];

    const menuItems = [
        { id: 'dashboard', label: t.dashboard, icon: BarChart3 },
        { id: 'classroom', label: t.classroom, icon: Video },
        { id: 'library', label: t.library, icon: BookOpen },
        { id: 'tests', label: t.tests, icon: Award },
        { id: 'forums', label: t.forums, icon: MessageSquare },
        { id: 'analytics', label: t.analytics, icon: BarChart3 },
    ];

    if (!currentUser) {
        return <LoginForm onLogin={setCurrentUser} language={language} setLanguage={setLanguage} />;
    }

    const renderCurrentView = () => {
        switch (currentView) {
            case 'dashboard': return <Dashboard user={currentUser} language={language} />;
            // ... (بقية الحالات للمكونات الأخرى)
            default: return <Dashboard user={currentUser} language={language} />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            {/* Sidebar */}
            <div className={`fixed inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : language === 'ar' ? 'translate-x-full' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
                <div className="flex items-center justify-between h-16 px-6 bg-blue-600 text-white">
                    <h1 className="text-lg font-bold truncate">{t.title}</h1>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <nav className="mt-8">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                setCurrentView(item.id);
                                setSidebarOpen(false);
                            }}
                            className={`flex items-center w-full px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors ${currentView === item.id ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : ''}`}
                        >
                            <item.icon className={`h-5 w-5 ${language === 'ar' ? 'ml-3' : 'mr-3'}`} />
                            {item.label}
                        </button>
                    ))}
                </nav>
                {/* User Info & Language Toggle */}
                <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {currentUser.name.charAt(0)}
                            </div>
                            <span className="text-sm text-gray-600 truncate">{currentUser.name}</span>
                        </div>
                        <button onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')} className="p-1 text-gray-400 hover:text-gray-600">
                            <Globe className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm border-b h-16 flex items-center justify-between px-4">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>
                        {/* <AIAssistant language={language} /> */}
                    </div>
                </header>
                <main className="flex-1 overflow-auto p-6">
                    {renderCurrentView()}
                </main>
            </div>
        </div>
    );
}

export default App;