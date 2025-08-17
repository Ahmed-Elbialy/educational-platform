import React, { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, Users, MessageSquare, Share, Hand, Settings, Phone } from 'lucide-react';

interface VirtualClassroomProps {
  user: any;
  language: string;
}

const VirtualClassroom: React.FC<VirtualClassroomProps> = ({ user, language }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [isHandRaised, setIsHandRaised] = useState(false);

  const translations = {
    ar: {
      classroom: 'الفصل الافتراضي',
      participants: 'المشاركون',
      chat: 'المحادثة',
      whiteboard: 'السبورة الذكية',
      shareScreen: 'مشاركة الشاشة',
      raiseHand: 'رفع اليد',
      settings: 'الإعدادات',
      leave: 'مغادرة الفصل',
      typeMessage: 'اكتب رسالة...',
      send: 'إرسال',
      teacher: 'المعلم',
      student: 'الطالب',
      online: 'متصل',
      mute: 'كتم الصوت',
      unmute: 'إلغاء كتم الصوت',
      camera: 'الكاميرا'
    },
    en: {
      classroom: 'Virtual Classroom',
      participants: 'Participants',
      chat: 'Chat',
      whiteboard: 'Smart Whiteboard',
      shareScreen: 'Share Screen',
      raiseHand: 'Raise Hand',
      settings: 'Settings',
      leave: 'Leave Class',
      typeMessage: 'Type a message...',
      send: 'Send',
      teacher: 'Teacher',
      student: 'Student',
      online: 'Online',
      mute: 'Mute',
      unmute: 'Unmute',
      camera: 'Camera'
    }
  };

  const t = translations[language as keyof typeof translations];

  const participants = [
    { id: 1, name: 'أ. أحمد البيلي', type: 'teacher', online: true, speaking: true },
    { id: 2, name: 'محمد علي', type: 'student', online: true, speaking: false },
    { id: 3, name: 'فاطمة أحمد', type: 'student', online: true, speaking: false },
    { id: 4, name: 'سارة محمد', type: 'student', online: true, speaking: false },
    { id: 5, name: 'علي حسن', type: 'student', online: false, speaking: false }
  ];

  const chatMessages = [
    { id: 1, user: 'أ. أحمد البيلي', message: 'مرحباً بكم في درس اليوم', time: '10:30', type: 'teacher' },
    { id: 2, user: 'محمد علي', message: 'شكراً أستاذ', time: '10:31', type: 'student' },
    { id: 3, user: 'فاطمة أحمد', message: 'هل يمكن إعادة الشرح؟', time: '10:32', type: 'student' }
  ];

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Add message logic here
      setChatMessage('');
    }
  };

  return (
    <div className="h-full flex">
      {/* Main Video Area */}
      <div className="flex-1 flex flex-col">
        {/* Video Grid */}
        <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden relative">
          {/* Main Teacher Video */}
          <div className="h-full relative">
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-3xl font-bold">أ</span>
                </div>
                <h3 className="text-xl font-semibold">أ. أحمد البيلي</h3>
                <p className="text-blue-200">المعلم الرئيسي</p>
              </div>
            </div>
            
            {/* Speaking Indicator */}
            <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
              يتحدث الآن
            </div>
          </div>

          {/* Student Videos */}
          <div className="absolute bottom-4 right-4 flex space-x-2">
            {participants.filter(p => p.type === 'student' && p.online).map((participant) => (
              <div key={participant.id} className="w-32 h-24 bg-gray-800 rounded-lg flex items-center justify-center border-2 border-gray-700">
                <div className="text-center text-white">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mb-1 mx-auto">
                    <span className="text-sm font-bold">{participant.name.charAt(0)}</span>
                  </div>
                  <p className="text-xs truncate">{participant.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white p-4 rounded-b-lg shadow-sm border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-3 rounded-full ${isMuted ? 'bg-red-500' : 'bg-gray-200'} hover:opacity-80 transition-all`}
              >
                {isMuted ? (
                  <MicOff className="h-5 w-5 text-white" />
                ) : (
                  <Mic className="h-5 w-5 text-gray-600" />
                )}
              </button>
              
              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`p-3 rounded-full ${isVideoOff ? 'bg-red-500' : 'bg-gray-200'} hover:opacity-80 transition-all`}
              >
                {isVideoOff ? (
                  <VideoOff className="h-5 w-5 text-white" />
                ) : (
                  <Video className="h-5 w-5 text-gray-600" />
                )}
              </button>
              
              <button className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                <Share className="h-5 w-5 text-gray-600" />
              </button>
              
              <button
                onClick={() => setIsHandRaised(!isHandRaised)}
                className={`p-3 rounded-full ${isHandRaised ? 'bg-yellow-500' : 'bg-gray-200'} hover:opacity-80 transition-all`}
              >
                <Hand className={`h-5 w-5 ${isHandRaised ? 'text-white' : 'text-gray-600'}`} />
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
              
              <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                {t.leave}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        {/* Participants */}
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            {t.participants} ({participants.filter(p => p.online).length})
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {participants.map((participant) => (
              <div key={participant.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    participant.type === 'teacher' ? 'bg-blue-600' : 'bg-gray-500'
                  }`}>
                    <span className="text-xs font-bold text-white">{participant.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{participant.name}</p>
                    <p className="text-xs text-gray-500">
                      {participant.type === 'teacher' ? t.teacher : t.student}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {participant.speaking && (
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  )}
                  <div className={`w-2 h-2 rounded-full ${participant.online ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 flex items-center">
              <MessageSquare className="h-5 w-5 mr-2" />
              {t.chat}
            </h3>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {chatMessages.map((message) => (
              <div key={message.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-medium ${
                    message.type === 'teacher' ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {message.user}
                  </span>
                  <span className="text-xs text-gray-400">{message.time}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <p className="text-sm text-gray-900">{message.message}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder={t.typeMessage}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t.send}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualClassroom;