import React, { useState } from 'react';
import { Award, Clock, CheckCircle, AlertCircle, Trophy, Play, FileText, BarChart } from 'lucide-react';

interface TestingSystemProps {
  user: any;
  language: string;
}

const TestingSystem: React.FC<TestingSystemProps> = ({ user, language }) => {
  const [activeTab, setActiveTab] = useState('available');
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [isTestActive, setIsTestActive] = useState(false);

  const translations = {
    ar: {
      tests: 'نظام الاختبارات',
      available: 'الاختبارات المتاحة',
      completed: 'المكتملة',
      results: 'النتائج',
      start: 'بدء الاختبار',
      continue: 'متابعة',
      retake: 'إعادة الاختبار',
      viewResult: 'عرض النتيجة',
      questions: 'سؤال',
      minutes: 'دقيقة',
      difficulty: 'الصعوبة',
      subject: 'المادة',
      score: 'النتيجة',
      grade: 'الدرجة',
      passed: 'نجح',
      failed: 'راسب',
      submit: 'تسليم الاختبار',
      next: 'التالي',
      previous: 'السابق',
      timeLeft: 'الوقت المتبقي',
      question: 'السؤال'
    },
    en: {
      tests: 'Testing System',
      available: 'Available Tests',
      completed: 'Completed',
      results: 'Results',
      start: 'Start Test',
      continue: 'Continue',
      retake: 'Retake',
      viewResult: 'View Result',
      questions: 'Questions',
      minutes: 'Minutes',
      difficulty: 'Difficulty',
      subject: 'Subject',
      score: 'Score',
      grade: 'Grade',
      passed: 'Passed',
      failed: 'Failed',
      submit: 'Submit Test',
      next: 'Next',
      previous: 'Previous',
      timeLeft: 'Time Left',
      question: 'Question'
    }
  };

  const t = translations[language as keyof typeof translations];

  const availableTests = [
    {
      id: 1,
      title: 'اختبار الرياضيات - الفصل الأول',
      subject: 'الرياضيات',
      questions: 20,
      duration: 45,
      difficulty: 'متوسط',
      description: 'اختبار شامل يغطي موضوعات الجبر والهندسة',
      status: 'available'
    },
    {
      id: 2,
      title: 'اختبار الفيزياء - الميكانيكا',
      subject: 'الفيزياء',
      questions: 15,
      duration: 30,
      difficulty: 'متقدم',
      description: 'اختبار في قوانين الحركة والقوى',
      status: 'available'
    },
    {
      id: 3,
      title: 'اختبار الكيمياء العامة',
      subject: 'الكيمياء',
      questions: 25,
      duration: 60,
      difficulty: 'مبتدئ',
      description: 'اختبار المفاهيم الأساسية في الكيمياء',
      status: 'available'
    }
  ];

  const completedTests = [
    {
      id: 4,
      title: 'اختبار الأحياء - الخلية',
      subject: 'الأحياء',
      score: 85,
      maxScore: 100,
      grade: 'A',
      status: 'passed',
      completedAt: '2024-01-15',
      duration: 40
    },
    {
      id: 5,
      title: 'اختبار التاريخ - العصر الحديث',
      subject: 'التاريخ',
      score: 70,
      maxScore: 100,
      grade: 'B',
      status: 'passed',
      completedAt: '2024-01-10',
      duration: 35
    }
  ];

  const sampleQuestions = [
    {
      id: 1,
      question: 'ما هو ناتج 2 + 3 × 4؟',
      options: ['14', '20', '10', '24'],
      correct: 0
    },
    {
      id: 2,
      question: 'أي من القوانين التالية يصف العلاقة بين القوة والتسارع؟',
      options: ['F = ma', 'E = mc²', 'P = mv', 'W = Fd'],
      correct: 0
    }
  ];

  const handleStartTest = (test: any) => {
    setSelectedTest(test);
    setIsTestActive(true);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswerSelect = (questionId: number, answerIndex: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitTest = () => {
    // Submit test logic
    setIsTestActive(false);
    setSelectedTest(null);
  };

  if (isTestActive && selectedTest) {
    const question = sampleQuestions[currentQuestion];
    return (
      <div className="max-w-4xl mx-auto">
        {/* Test Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedTest.title}</h2>
              <p className="text-gray-600">{t.question} {currentQuestion + 1} من {sampleQuestions.length}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                <Clock className="h-4 w-4 mr-2" />
                <span className="font-medium">42:30</span>
              </div>
              <button
                onClick={handleSubmitTest}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {t.submit}
              </button>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">{question.question}</h3>
          
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(question.id, index.toString())}
                className={`w-full p-4 text-right rounded-lg border-2 transition-all ${
                  answers[question.id] === index.toString()
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t.previous}
          </button>
          
          <div className="flex space-x-2">
            {sampleQuestions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  currentQuestion === index
                    ? 'border-blue-500 bg-blue-500 text-white'
                    : answers[index + 1]
                    ? 'border-green-500 bg-green-500 text-white'
                    : 'border-gray-300 text-gray-700 hover:border-blue-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          
          <button
            onClick={handleNextQuestion}
            disabled={currentQuestion === sampleQuestions.length - 1}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t.next}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t.tests}</h1>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-sm text-gray-500">متوسط النتائج</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'available', label: t.available },
            { id: 'completed', label: t.completed },
            { id: 'results', label: t.results }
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

      {/* Available Tests */}
      {activeTab === 'available' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableTests.map((test) => (
            <div key={test.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{test.title}</h3>
                <Award className="h-5 w-5 text-blue-600" />
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{test.description}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{t.subject}:</span>
                  <span className="font-medium">{test.subject}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{t.questions}:</span>
                  <span className="font-medium">{test.questions}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">المدة:</span>
                  <span className="font-medium">{test.duration} {t.minutes}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">{t.difficulty}:</span>
                  <span className={`font-medium ${
                    test.difficulty === 'متقدم' ? 'text-red-600' :
                    test.difficulty === 'متوسط' ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {test.difficulty}
                  </span>
                </div>
              </div>
              
              <button
                onClick={() => handleStartTest(test)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <Play className="h-4 w-4 mr-2" />
                {t.start}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Completed Tests */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {completedTests.map((test) => (
            <div key={test.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{test.title}</h3>
                  <p className="text-gray-600 text-sm">{test.subject} • مكتمل في {test.completedAt}</p>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{test.score}/{test.maxScore}</div>
                    <div className="text-sm text-gray-500">{t.score}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-lg font-bold ${
                      test.status === 'passed' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {test.grade}
                    </div>
                    <div className="text-sm text-gray-500">{t.grade}</div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {test.status === 'passed' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      test.status === 'passed' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {test.status === 'passed' ? t.passed : t.failed}
                    </span>
                  </div>
                  
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    {t.viewResult}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results Overview */}
      {activeTab === 'results' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">الاختبارات المكتملة</h3>
              <Trophy className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">12</div>
            <p className="text-gray-600 text-sm">من أصل 15 اختبار متاح</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">متوسط النتائج</h3>
              <BarChart className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">85%</div>
            <p className="text-gray-600 text-sm">أداء ممتاز</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">معدل النجاح</h3>
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">92%</div>
            <p className="text-gray-600 text-sm">11 من 12 اختبار</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestingSystem;