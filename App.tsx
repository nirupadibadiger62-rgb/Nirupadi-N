
import React, { useState, useRef, useEffect } from 'react';
import { Subject, Message, Quiz, User, AppLanguage, LeaderboardEntry } from './types';
import { SUBJECT_CONFIG, SAMPLE_PROMPTS, TRANSLATIONS, LANGUAGES_LIST } from './constants';
import { generateLessonStream, generateTopicImage, generateQuiz } from './services/gemini';
import QuizModal from './components/QuizModal';
import Markdown from './components/Markdown';
import LoginScreen from './components/LoginScreen';
import SubscriptionModal from './components/SubscriptionModal';
import Leaderboard from './components/Leaderboard';
import { 
  Send, 
  ArrowLeft, 
  Sparkles, 
  Image as ImageIcon, 
  BrainCircuit, 
  GraduationCap,
  ChevronRight,
  Menu,
  Settings,
  LogOut,
  Crown,
  Languages,
  Pencil,
  Check,
  X,
  Trophy,
  Coins
} from 'lucide-react';

// Mock Leaderboard Data
const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'u1', name: 'Priya Sharma', points: 1250, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya', board: 'CBSE', rank: 1 },
  { id: 'u2', name: 'Rahul Verma', points: 1100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul', board: 'Karnataka State', rank: 2 },
  { id: 'u3', name: 'Ananya Gupta', points: 950, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya', board: 'ICSE', rank: 3 },
  { id: 'u4', name: 'Mohammed Ali', points: 800, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ali', board: 'Maharashtra State', rank: 4 },
  { id: 'u5', name: 'Karthik R', points: 720, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Karthik', board: 'Tamil Nadu State', rank: 5 },
];

export default function App() {
  // State
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  
  // Profile Editing State
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Translations helper (fall back to English if translation missing in generic structure)
  const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  // Auth Handlers
  const handleLogin = (board: string) => {
    const randomId = Math.random().toString(36).substring(7);
    setUser({
      id: randomId,
      name: 'Student', // Default name, user can edit
      email: 'student@gmail.com',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomId}`,
      isPro: false,
      board: board,
      points: 100 // Starting bonus points
    });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveSubject(null);
    setMessages([]);
    setIsSidebarOpen(false);
  };

  const handleSubscribe = () => {
    // Simulate Payment
    if (user) {
      setTimeout(() => {
        setUser({ ...user, isPro: true });
        setShowSubscription(false);
        alert("Payment Successful via UPI (8867469630)! Welcome to Pro.");
      }, 1500);
    }
  };

  const handleSaveName = () => {
    if (user && newName.trim()) {
      setUser({ ...user, name: newName.trim() });
      setIsEditingName(false);
    }
  };
  
  const handleQuizComplete = (pointsEarned: number) => {
      if (user) {
          setUser(prev => prev ? { ...prev, points: prev.points + pointsEarned } : null);
      }
      setCurrentQuiz(null);
  };

  // Chat Handlers
  const handleSubjectSelect = (subject: Subject) => {
    setActiveSubject(subject);
    
    // Auto-switch language if Kannada subject is selected and not already in Kannada
    let welcomeMsg = `Hello ${user?.name || ''}! I'm your ${subject} teacher. I can explain complex topics, create visual aids, and quiz you to ensure you understand. What would you like to learn today?`;
    
    if (subject === Subject.KANNADA) {
        welcomeMsg = `ನಮಸ್ಕಾರ ${user?.name || ''}! ನಾನು ನಿಮ್ಮ ಕನ್ನಡ ಶಿಕ್ಷಕ. ನಾನು ಕನ್ನಡ ಸಾಹಿತ್ಯ, ವ್ಯಾಕರಣ ಮತ್ತು ಇತಿಹಾಸವನ್ನು ಕಲಿಸುತ್ತೇನೆ. ಇಂದು ನೀವು ಏನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ? (ಉತ್ತರವನ್ನು ಕನ್ನಡದಲ್ಲಿಯೇ ನೀಡುತ್ತೇನೆ)`;
    } else if (language === 'kn') {
        welcomeMsg = `ನಮಸ್ಕಾರ ${user?.name || ''}! ನಾನು ನಿಮ್ಮ ${subject} ಶಿಕ್ಷಕ. ನಾನು ಸಂಕೀರ್ಣ ವಿಷಯಗಳನ್ನು ವಿವರಿಸಬಲ್ಲೆ, ದೃಶ್ಯ ಸಾಧನಗಳನ್ನು ರಚಿಸಬಲ್ಲೆ ಮತ್ತು ನೀವು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ರಸಪ್ರಶ್ನೆ ಮಾಡಬಲ್ಲೆ. ಇಂದು ನೀವು ಏನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?`;
    } else if (language === 'hi') {
        welcomeMsg = `नमस्ते ${user?.name || ''}! मैं आपका ${subject} शिक्षक हूँ। मैं जटिल विषयों को समझा सकता हूँ, दृश्य सहायता बना सकता हूँ, और यह सुनिश्चित करने के लिए आपसे प्रश्न पूछ सकता हूँ कि आप समझ गए हैं। आज आप क्या सीखना चाहेंगे?`;
    }

    setMessages([{
      id: 'welcome',
      role: 'ai',
      content: welcomeMsg,
      timestamp: Date.now()
    }]);
    setIsSidebarOpen(false);
  };

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim() || !activeSubject || isGenerating) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsGenerating(true);

    const aiMessageId = (Date.now() + 1).toString();
    const aiMessage: Message = {
      id: aiMessageId,
      role: 'ai',
      content: '',
      timestamp: Date.now(),
      isLoading: true,
      isThinking: true
    };

    setMessages(prev => [...prev, aiMessage]);

    try {
      // Pass language context to service
      // If subject is Kannada, we force Kannada language in service, regardless of app setting
      const effectiveLanguage = activeSubject === Subject.KANNADA ? 'kn' : language;

      let fullText = "";
      await generateLessonStream(
          activeSubject, 
          text, 
          effectiveLanguage,
          user?.board || "CBSE",
          (chunk) => {
            setMessages(prev => prev.map(msg => 
              msg.id === aiMessageId 
                ? { ...msg, content: chunk, isLoading: false, isThinking: false } 
                : msg
            ));
            fullText = chunk;
      });

      if (fullText.length > 100) {
        setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, isLoading: true } : msg
        ));
        
        const imageData = await generateTopicImage(activeSubject, text);
        
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessageId 
            ? { ...msg, relatedImage: imageData || undefined, isLoading: false } 
            : msg
        ));
      } else {
        setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, isLoading: false } : msg
        ));
      }

    } catch (error) {
      console.error("Error in message flow:", error);
      setMessages(prev => prev.map(msg => 
        msg.id === aiMessageId 
          ? { ...msg, content: "Connection error. Please try again.", isLoading: false } 
          : msg
      ));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateQuiz = async (topic: string) => {
    if (!activeSubject) return;
    const btn = document.getElementById(`quiz-btn-${topic.substring(0,10)}`);
    if(btn) btn.innerText = "Creating...";

    const effectiveLanguage = activeSubject === Subject.KANNADA ? 'kn' : language;
    const quiz = await generateQuiz(activeSubject, topic, effectiveLanguage);
    if (quiz) {
      setCurrentQuiz(quiz);
    }
    
    if(btn) btn.innerText = t.takeQuiz;
  };

  // Components
  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-40 w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 flex flex-col`}>
      <div className="p-6 border-b flex justify-between items-center">
        <div className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
          <GraduationCap size={28} />
          <span>Niru.Ai</span>
        </div>
        <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-500">
          <ArrowLeft size={24} />
        </button>
      </div>
      
      {/* User Profile Section */}
      {user && (
        <div className="p-4 border-b bg-gray-50">
           <div className="flex items-center gap-3 mb-3">
              <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
              <div className="flex-1 min-w-0">
                 {isEditingName ? (
                   <div className="flex items-center gap-1">
                      <input 
                        type="text" 
                        value={newName} 
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full text-sm border rounded px-1 py-0.5"
                        autoFocus
                      />
                      <button onClick={handleSaveName} className="text-green-600"><Check size={14}/></button>
                      <button onClick={() => setIsEditingName(false)} className="text-red-600"><X size={14}/></button>
                   </div>
                 ) : (
                   <div className="flex items-center justify-between group">
                     <p className="font-semibold text-sm text-gray-900 truncate">{user.name}</p>
                     <button 
                        onClick={() => {
                          setNewName(user.name);
                          setIsEditingName(true);
                        }}
                        className="text-gray-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"
                     >
                       <Pencil size={12} />
                     </button>
                   </div>
                 )}
                 <div className="text-xs text-gray-500 mb-1">{user.board.split(' ')[0]}</div>
                 <div className="flex items-center gap-1 mt-1">
                   {user.isPro ? (
                     <span className="text-[10px] font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                       <Crown size={10} /> {t.proBadge}
                     </span>
                   ) : (
                     <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                       {t.freeBadge}
                     </span>
                   )}
                   <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                       <Coins size={10} /> {user.points}
                   </span>
                 </div>
              </div>
           </div>
           
           {!user.isPro && (
             <button 
               onClick={() => setShowSubscription(true)}
               className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
             >
               <Sparkles size={12} /> {t.upgradeToPro} (₹1)
             </button>
           )}
           
           <button 
               onClick={() => {
                   setShowLeaderboard(true);
                   setIsSidebarOpen(false);
               }}
               className="w-full mt-2 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
           >
               <Trophy size={12} className="text-yellow-500" /> {t.leaderboard}
           </button>
        </div>
      )}

      {/* Settings / Language */}
      <div className="px-4 py-2 relative">
         <div className="flex items-center justify-between text-sm text-gray-500 font-medium mb-2 px-2 mt-2">
            <span>{t.language}</span>
            <Languages size={14} />
         </div>
         <button 
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="w-full py-2 px-3 bg-gray-100 rounded-lg text-sm text-left flex justify-between items-center hover:bg-gray-200 transition"
         >
            <span>{LANGUAGES_LIST.find(l => l.code === language)?.name}</span>
            <ChevronRight size={14} className={`transform transition-transform ${showLanguageMenu ? 'rotate-90' : ''}`} />
         </button>
         
         {showLanguageMenu && (
             <div className="absolute left-4 right-4 mt-1 bg-white border shadow-lg rounded-xl max-h-60 overflow-y-auto z-50">
                 {LANGUAGES_LIST.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => {
                            setLanguage(lang.code);
                            setShowLanguageMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 flex justify-between ${language === lang.code ? 'text-indigo-600 font-bold bg-indigo-50' : 'text-gray-700'}`}
                    >
                        <span>{lang.name}</span>
                        <span className="text-xs text-gray-400">{lang.nativeName}</span>
                    </button>
                 ))}
             </div>
         )}
      </div>
      
      <div className="flex-1 p-4 space-y-2 overflow-y-auto">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">{t.subjects}</h3>
        {Object.values(Subject).map((subject) => {
          const config = SUBJECT_CONFIG[subject];
          const Icon = config.icon;
          const isActive = activeSubject === subject;
          
          return (
            <button
              key={subject}
              onClick={() => handleSubjectSelect(subject)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className={`p-2 rounded-lg ${isActive ? 'bg-white' : 'bg-gray-100'}`}>
                <Icon size={20} className={isActive ? config.color : 'text-gray-500'} />
              </div>
              <span className="font-medium text-sm text-left">{subject}</span>
              {isActive && <ChevronRight size={16} className="ml-auto opacity-50" />}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-2 text-gray-500 hover:text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
        >
          <LogOut size={18} /> {t.logout}
        </button>
      </div>
    </div>
  );

  // ----------------------------------------------------------------------
  // RENDER LOGIC
  // ----------------------------------------------------------------------

  if (!user) {
    return <LoginScreen onLogin={handleLogin} translations={t} />;
  }

  // Landing Screen (After Login, Before Subject Selection)
  if (!activeSubject) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Simple Header for Landing */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
            <GraduationCap size={32} />
            <span>Niru.Ai</span>
          </div>
          <div className="flex items-center gap-4">
             {/* Show current points on landing */}
             <div className="hidden md:flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200 text-yellow-700 text-sm font-bold">
                 <Coins size={14} /> {user.points} pts
             </div>
             <button 
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-sm text-gray-600 relative"
             >
                {language.toUpperCase()}
                {showLanguageMenu && (
                    <div className="absolute top-12 right-0 w-48 bg-white border shadow-xl rounded-xl max-h-60 overflow-y-auto z-50">
                        {LANGUAGES_LIST.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setLanguage(lang.code);
                                    setShowLanguageMenu(false);
                                }}
                                className={`w-full text-left px-4 py-3 text-sm hover:bg-indigo-50 flex justify-between border-b border-gray-50 last:border-0 ${language === lang.code ? 'text-indigo-600 font-bold bg-indigo-50' : 'text-gray-700'}`}
                            >
                                <span>{lang.name}</span>
                                <span className="text-xs text-gray-400">{lang.nativeName}</span>
                            </button>
                        ))}
                    </div>
                )}
             </button>
             
            <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200 cursor-pointer" onClick={() => setIsSidebarOpen(true)} />
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto p-6 md:p-12 w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              {t.welcomeTitle}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              {t.welcomeSubtitle}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm text-gray-500 font-medium">
              <Sparkles size={16} className="text-indigo-500" />
              {t.poweredBy}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(Subject).map((subject) => {
              const config = SUBJECT_CONFIG[subject];
              const Icon = config.icon;
              
              return (
                <button
                  key={subject}
                  onClick={() => handleSubjectSelect(subject)}
                  className="group relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${config.gradient}`}></div>
                  <div className="mb-6 inline-flex p-4 rounded-2xl bg-gray-50 group-hover:bg-indigo-50 transition-colors">
                    <Icon size={32} className={`${config.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{subject}</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{config.description}</p>
                  <div className="flex items-center text-sm font-semibold text-indigo-600 gap-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                    Start Learning <ArrowLeft className="rotate-180" size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        </main>
        
        {isSidebarOpen && (
           <div className="fixed inset-0 z-50">
               <div className="absolute inset-0 bg-black/20" onClick={() => setIsSidebarOpen(false)} />
               <Sidebar />
           </div>
        )}
        
        {showSubscription && (
          <SubscriptionModal 
            onClose={() => setShowSubscription(false)} 
            onSubscribe={handleSubscribe} 
            translations={t}
          />
        )}
        
        {showLeaderboard && (
          <Leaderboard 
            entries={MOCK_LEADERBOARD} 
            currentUserParams={user}
            onClose={() => setShowLeaderboard(false)}
          />
        )}
      </div>
    );
  }

  // Active Subject Chat Interface
  const config = SUBJECT_CONFIG[activeSubject];

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <Sidebar />

      <div className="flex-1 flex flex-col h-full relative">
        {/* Chat Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-3">
               <div className={`p-2 rounded-lg bg-gradient-to-br ${config.gradient} text-white shadow-md`}>
                  <config.icon size={20} />
               </div>
               <div>
                  <h2 className="font-bold text-gray-900">{activeSubject}</h2>
                  <p className="text-xs text-gray-500 hidden md:block">{config.description}</p>
               </div>
            </div>
          </div>
          <button 
             onClick={() => setActiveSubject(null)}
             className="text-sm font-medium text-gray-500 hover:text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t.changeSubject}
          </button>
        </header>

        {/* Messages Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] md:max-w-[75%] lg:max-w-[60%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-gray-900 text-white' 
                    : `bg-gradient-to-br ${config.gradient} text-white`
                }`}>
                  {msg.role === 'user' ? (user.avatar ? <img src={user.avatar} className="w-full h-full rounded-full" /> : 'You') : <Sparkles size={18} />}
                </div>

                {/* Bubble */}
                <div className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-2xl p-5 shadow-sm relative ${
                    msg.role === 'user' 
                      ? 'bg-gray-900 text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                  }`}>
                    {msg.content ? (
                      <Markdown content={msg.content} />
                    ) : (
                       msg.isThinking ? (
                         <div className="flex items-center gap-2 text-gray-400 py-2">
                            <BrainCircuit className="animate-pulse" size={18} />
                            <span className="text-sm">{t.thinking}</span>
                         </div>
                       ) : (
                         <span className="flex gap-1 h-6 items-center">
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                         </span>
                       )
                    )}
                  </div>

                  {/* AI Extra Content: Images and Actions */}
                  {msg.role === 'ai' && (
                    <div className="flex flex-col gap-3 w-full animate-fade-in">
                       {/* Generated Image */}
                       {msg.relatedImage && (
                          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md max-w-md w-full mt-1 group relative">
                              <img 
                                src={`data:image/png;base64,${msg.relatedImage}`} 
                                alt="Visual explanation" 
                                className="w-full h-auto object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                <span className="text-white text-sm font-medium flex items-center gap-2">
                                    <ImageIcon size={16} /> AI Generated Visual
                                </span>
                              </div>
                          </div>
                       )}

                       {/* Interactive Buttons (Only for completed messages with substantial content) */}
                       {!msg.isLoading && msg.content.length > 50 && (
                          <div className="flex flex-wrap gap-2 mt-1">
                             <button 
                                id={`quiz-btn-${msg.id}`}
                                onClick={() => handleGenerateQuiz(msg.content.slice(0, 100))}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium transition-colors border border-indigo-200"
                             >
                                <BrainCircuit size={16} />
                                {t.takeQuiz}
                             </button>
                          </div>
                       )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </main>

        {/* Input Area */}
        <div className="p-4 bg-white border-t">
           <div className="max-w-4xl mx-auto flex flex-col gap-4">
              {/* Sample Prompts (only if chat is empty-ish) */}
              {messages.length < 3 && (
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {SAMPLE_PROMPTS[activeSubject].map((prompt, idx) => (
                        <button 
                            key={idx}
                            onClick={() => handleSendMessage(prompt)}
                            className="whitespace-nowrap px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-600 text-sm hover:bg-gray-100 hover:border-indigo-300 transition-colors"
                        >
                            {prompt}
                        </button>
                    ))}
                </div>
              )}

              <div className="relative flex items-center">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={`${t.typePlaceholder} ${activeSubject}...`}
                    disabled={isGenerating}
                    className="w-full pl-5 pr-14 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all shadow-sm"
                />
                <button
                    onClick={() => handleSendMessage()}
                    disabled={!input.trim() || isGenerating}
                    className={`absolute right-3 p-2 rounded-xl transition-all ${
                        !input.trim() || isGenerating 
                        ? 'text-gray-400 bg-gray-200 cursor-not-allowed' 
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30'
                    }`}
                >
                    <Send size={20} />
                </button>
              </div>
              <div className="text-center text-xs text-gray-400 flex flex-col items-center gap-1">
                <p>{t.verifyInfo}</p>
                <p className="font-medium opacity-80">{t.poweredBy}</p>
              </div>
           </div>
        </div>
      </div>

      {currentQuiz && (
        <QuizModal 
            quiz={currentQuiz} 
            onClose={handleQuizComplete} 
        />
      )}
      
      {showSubscription && (
        <SubscriptionModal 
            onClose={() => setShowSubscription(false)} 
            onSubscribe={handleSubscribe} 
            translations={t}
        />
      )}
      
      {showLeaderboard && user && (
        <Leaderboard 
            entries={MOCK_LEADERBOARD} 
            currentUserParams={user}
            onClose={() => setShowLeaderboard(false)}
        />
      )}
    </div>
  );
}
