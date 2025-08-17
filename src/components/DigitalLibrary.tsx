import React, { useState } from 'react';
import { Search, Filter, BookOpen, Play, FileText, Award, Star, Download, Eye } from 'lucide-react';

interface DigitalLibraryProps {
  user: any;
  language: string;
}

const DigitalLibrary: React.FC<DigitalLibraryProps> = ({ user, language }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const translations = {
    ar: {
      library: 'المكتبة الرقمية',
      search: 'البحث',
      filter: 'تصفية',
      all: 'الكل',
      videos: 'فيديوهات',
      articles: 'مقالات',
      books: 'كتب',
      tests: 'اختبارات',
      searchPlaceholder: 'ابحث في المكتبة...',
      watch: 'مشاهدة',
      read: 'قراءة',
      take: 'أداء الاختبار',
      download: 'تحميل',
      level: 'المستوى',
      duration: 'المدة',
      pages: 'صفحة',
      questions: 'سؤال',
      rating: 'التقييم'
    },
    en: {
      library: 'Digital Library',
      search: 'Search',
      filter: 'Filter',
      all: 'All',
      videos: 'Videos',
      articles: 'Articles',
      books: 'Books',
      tests: 'Tests',
      searchPlaceholder: 'Search in library...',
      watch: 'Watch',
      read: 'Read',
      take: 'Take Test',
      download: 'Download',
      level: 'Level',
      duration: 'Duration',
      pages: 'Pages',
      questions: 'Questions',
      rating: 'Rating'
    }
  };

  const t = translations[language as keyof typeof translations];

  const categories = [
    { id: 'all', label: t.all },
    { id: 'videos', label: t.videos },
    { id: 'articles', label: t.articles },
    { id: 'books', label: t.books },
    { id: 'tests', label: t.tests }
  ];

  const resources = [
    {
      id: 1,
      type: 'video',
      title: 'مقدمة في الرياضيات المتقدمة',
      description: 'شرح مفصل للمفاهيم الأساسية في الرياضيات',
      duration: '45 دقيقة',
      level: 'متوسط',
      rating: 4.8,
      views: 1250,
      thumbnail: 'https://images.pexels.com/photos/3862634/pexels-photo-3862634.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      type: 'book',
      title: 'أسس الفيزياء الحديثة',
      description: 'كتاب شامل يغطي مواضيع الفيزياء الحديثة',
      pages: 320,
      level: 'متقدم',
      rating: 4.9,
      downloads: 890,
      thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      type: 'article',
      title: 'تطبيقات الذكاء الاصطناعي في التعليم',
      description: 'مقال يستكشف استخدام الذكاء الاصطناعي في البيئة التعليمية',
      readTime: '15 دقيقة',
      level: 'مبتدئ',
      rating: 4.6,
      views: 2100,
      thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      type: 'test',
      title: 'اختبار الكيمياء العامة',
      description: 'اختبار شامل في مادة الكيمياء العامة',
      questions: 25,
      level: 'متوسط',
      rating: 4.7,
      attempts: 650,
      thumbnail: 'https://images.pexels.com/photos/3861961/pexels-photo-3861961.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      type: 'video',
      title: 'البرمجة بلغة Python',
      description: 'دورة متكاملة لتعلم البرمجة بلغة Python',
      duration: '2 ساعة 30 دقيقة',
      level: 'مبتدئ',
      rating: 4.9,
      views: 3200,
      thumbnail: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      type: 'book',
      title: 'تاريخ الحضارة الإسلامية',
      description: 'استكشاف شامل لتاريخ الحضارة الإسلامية وإنجازاتها',
      pages: 450,
      level: 'متوسط',
      rating: 4.8,
      downloads: 1200,
      thumbnail: 'https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeCategory === 'all' || resource.type === activeCategory.slice(0, -1);
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Play;
      case 'book':
        return BookOpen;
      case 'article':
        return FileText;
      case 'test':
        return Award;
      default:
        return BookOpen;
    }
  };

  const getResourceAction = (type: string) => {
    switch (type) {
      case 'video':
        return t.watch;
      case 'book':
        return t.read;
      case 'article':
        return t.read;
      case 'test':
        return t.take;
      default:
        return t.read;
    }
  };

  const getResourceMeta = (resource: any) => {
    switch (resource.type) {
      case 'video':
        return resource.duration;
      case 'book':
        return `${resource.pages} ${t.pages}`;
      case 'article':
        return resource.readTime;
      case 'test':
        return `${resource.questions} ${t.questions}`;
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t.library}</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex space-x-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-2 rounded-full border transition-all ${
              activeCategory === category.id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-300'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => {
          const ResourceIcon = getResourceIcon(resource.type);
          return (
            <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img
                  src={resource.thumbnail}
                  alt={resource.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs flex items-center">
                    <ResourceIcon className="h-3 w-3 mr-1" />
                    {resource.type}
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
                    {resource.level}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{resource.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{resource.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      {resource.rating}
                    </div>
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {resource.views || resource.downloads || resource.attempts}
                    </div>
                  </div>
                  <span className="text-sm text-blue-600 font-medium">{getResourceMeta(resource)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                    <ResourceIcon className="h-4 w-4 mr-2" />
                    {getResourceAction(resource.type)}
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد نتائج</h3>
          <p className="text-gray-600">جرب تغيير كلمات البحث أو الفلتر</p>
        </div>
      )}
    </div>
  );
};

export default DigitalLibrary;