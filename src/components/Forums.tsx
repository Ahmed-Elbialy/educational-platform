import React, { useState } from 'react';
import { MessageSquare, Users, Calendar, Pin, ThumbsUp, MessageCircle, Search, Plus, Filter } from 'lucide-react';

interface ForumsProps {
  user: any;
  language: string;
}

const Forums: React.FC<ForumsProps> = ({ user, language }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
  const [newReply, setNewReply] = useState('');

  const translations = {
    ar: {
      forums: 'منتديات النقاش',
      categories: 'الفئات',
      all: 'الكل',
      general: 'عام',
      homework: 'الواجبات',
      projects: 'المشاريع',
      questions: 'أسئلة',
      announcements: 'الإعلانات',
      search: 'البحث',
      newTopic: 'موضوع جديد',
      filter: 'تصفية',
      replies: 'رد',
      views: 'مشاهدة',
      lastActivity: 'آخر نشاط',
      pinned: 'مثبت',
      reply: 'رد',
      sendReply: 'إرسال الرد',
      typeReply: 'اكتب ردك...',
      back: 'العودة',
      likes: 'إعجاب',
      author: 'الكاتب',
      joinDiscussion: 'انضم للنقاش'
    },
    en: {
      forums: 'Discussion Forums',
      categories: 'Categories',
      all: 'All',
      general: 'General',
      homework: 'Homework',
      projects: 'Projects',
      questions: 'Questions',
      announcements: 'Announcements',
      search: 'Search',
      newTopic: 'New Topic',
      filter: 'Filter',
      replies: 'Replies',
      views: 'Views',
      lastActivity: 'Last Activity',
      pinned: 'Pinned',
      reply: 'Reply',
      sendReply: 'Send Reply',
      typeReply: 'Type your reply...',
      back: 'Back',
      likes: 'Likes',
      author: 'Author',
      joinDiscussion: 'Join Discussion'
    }
  };

  const t = translations[language as keyof typeof translations];

  const categories = [
    { id: 'all', label: t.all, count: 45 },
    { id: 'general', label: t.general, count: 12 },
    { id: 'homework', label: t.homework, count: 8 },
    { id: 'projects', label: t.projects, count: 15 },
    { id: 'questions', label: t.questions, count: 18 },
    { id: 'announcements', label: t.announcements, count: 3 }
  ];

  const topics = [
    {
      id: 1,
      title: 'مشروع الرياضيات الجماعي - المجموعة الأولى',
      category: 'projects',
      author: 'سارة أحمد',
      authorAvatar: 'S',
      content: 'نحتاج للتنسيق حول موعد اجتماعنا القادم لمناقشة تفاصيل مشروع الرياضيات...',
      replies: 12,
      views: 45,
      likes: 8,
      lastActivity: '2 ساعة',
      isPinned: false,
      tags: ['مشروع', 'رياضيات', 'تعاون']
    },
    {
      id: 2,
      title: 'سؤال حول حل المعادلات التربيعية',
      category: 'questions',
      author: 'محمد علي',
      authorAvatar: 'م',
      content: 'أواجه صعوبة في فهم طريقة حل المعادلات التربيعية بالطريقة العامة...',
      replies: 5,
      views: 28,
      likes: 12,
      lastActivity: '4 ساعات',
      isPinned: false,
      tags: ['رياضيات', 'معادلات', 'مساعدة']
    },
    {
      id: 3,
      title: 'إعلان: تغيير موعد اختبار الفيزياء',
      category: 'announcements',
      author: 'أ. أحمد البيلي',
      authorAvatar: 'أ',
      content: 'نعلمكم بأنه تم تأجيل اختبار الفيزياء من يوم الثلاثاء إلى يوم الخميس...',
      replies: 8,
      views: 120,
      likes: 3,
      lastActivity: '6 ساعات',
      isPinned: true,
      tags: ['إعلان', 'فيزياء', 'اختبار']
    }
  ];

  const topicReplies = [
    {
      id: 1,
      author: 'فاطمة محمد',
      authorAvatar: 'ف',
      content: 'أقترح أن نجتمع يوم الخميس الساعة 3 مساءً في المكتبة',
      timestamp: '1 ساعة',
      likes: 3
    },
    {
      id: 2,
      author: 'علي حسن',
      authorAvatar: 'ع',
      content: 'موافق على الموعد، سأحضر جميع المواد المطلوبة',
      timestamp: '45 دقيقة',
      likes: 2
    }
  ];

  const filteredTopics = topics.filter(topic => {
    const matchesCategory = activeCategory === 'all' || topic.category === activeCategory;
    const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSendReply = () => {
    if (newReply.trim()) {
      // Add reply logic here
      setNewReply('');
    }
  };

  if (selectedTopic) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back button */}
        <button
          onClick={() => setSelectedTopic(null)}
          className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
        >
          ← {t.back}
        </button>

        {/* Topic Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {selectedTopic.isPinned && (
                <div className="flex items-center text-yellow-600 mb-2">
                  <Pin className="h-4 w-4 mr-1" />
                  <span className="text-sm font-medium">{t.pinned}</span>
                </div>
              )}
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedTopic.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold mr-2">
                    {selectedTopic.authorAvatar}
                  </div>
                  {selectedTopic.author}
                </div>
                <span>•</span>
                <span>{selectedTopic.lastActivity}</span>
                <span>•</span>
                <span>{selectedTopic.views} {t.views}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors">
                <ThumbsUp className="h-4 w-4" />
                <span>{selectedTopic.likes}</span>
              </button>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <p className="text-gray-700">{selectedTopic.content}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedTopic.tags.map((tag: string, index: number) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Replies */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {t.replies} ({topicReplies.length})
          </h3>
          
          {topicReplies.map((reply) => (
            <div key={reply.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {reply.authorAvatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{reply.author}</p>
                    <p className="text-sm text-gray-500">{reply.timestamp}</p>
                  </div>
                </div>
                <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{reply.likes}</span>
                </button>
              </div>
              <p className="text-gray-700">{reply.content}</p>
            </div>
          ))}
        </div>

        {/* Reply Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="font-semibold text-gray-900 mb-4">{t.joinDiscussion}</h4>
          <div className="space-y-4">
            <textarea
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              placeholder={t.typeReply}
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <button
              onClick={handleSendReply}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t.sendReply}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t.forums}</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="البحث في المنتديات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="h-4 w-4 text-gray-600" />
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4 mr-2" />
            {t.newTopic}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-fit">
          <h3 className="font-semibold text-gray-900 mb-4">{t.categories}</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{category.label}</span>
                <span className="text-sm bg-gray-200 px-2 py-1 rounded-full">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div className="lg:col-span-3 space-y-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedTopic(topic)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {topic.isPinned && <Pin className="h-4 w-4 text-yellow-600" />}
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {categories.find(c => c.id === topic.category)?.label}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                    {topic.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {topic.content}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {topic.authorAvatar}
                      </div>
                      <span>{topic.author}</span>
                    </div>
                    <span>•</span>
                    <span>{topic.lastActivity}</span>
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{topic.replies}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{topic.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{topic.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredTopics.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مواضيع</h3>
              <p className="text-gray-600">جرب تغيير الفلتر أو إنشاء موضوع جديد</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Forums;