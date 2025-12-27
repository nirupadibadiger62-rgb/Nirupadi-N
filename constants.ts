
import { Subject, AppLanguage } from './types';
import { 
  Calculator, 
  FlaskConical, 
  Globe, 
  BookOpen, 
  Languages, 
  ScrollText,
  Atom,
  Bot,
  Dumbbell,
  Palette,
  Trophy
} from 'lucide-react';

export const SUBJECT_CONFIG: Record<Subject, { icon: any, color: string, description: string, gradient: string }> = {
  [Subject.MATHS]: {
    icon: Calculator,
    color: 'text-blue-600',
    description: 'Algebra, Geometry, Calculus & Statistics',
    gradient: 'from-blue-500 to-cyan-500'
  },
  [Subject.SCIENCE]: {
    icon: FlaskConical,
    color: 'text-purple-600',
    description: 'General Science, Chemistry & Biology',
    gradient: 'from-purple-500 to-pink-500'
  },
  [Subject.PHYSICS]: {
    icon: Atom,
    color: 'text-violet-600',
    description: 'Mechanics, Electricity, Optics & Quantum Physics',
    gradient: 'from-violet-600 to-indigo-600'
  },
  [Subject.SOCIAL_SCIENCE]: {
    icon: Globe,
    color: 'text-green-600',
    description: 'History, Geography, Political Science & Economics',
    gradient: 'from-green-500 to-emerald-500'
  },
  [Subject.ENGLISH]: {
    icon: BookOpen,
    color: 'text-red-600',
    description: 'Grammar, Literature, Poetry & Composition',
    gradient: 'from-red-500 to-orange-500'
  },
  [Subject.KANNADA]: {
    icon: ScrollText,
    color: 'text-yellow-600',
    description: 'Literature, Grammar & Regional History',
    gradient: 'from-yellow-500 to-amber-500'
  },
  [Subject.HINDI]: {
    icon: Languages,
    color: 'text-indigo-600',
    description: 'National Language, Poetry & Prose',
    gradient: 'from-indigo-500 to-violet-500'
  },
  [Subject.AI_LEARNING]: {
    icon: Bot,
    color: 'text-cyan-600',
    description: 'Basics of AI, Coding, Python & Future Tech',
    gradient: 'from-cyan-500 to-blue-500'
  },
  [Subject.PHYSICAL_EDUCATION]: {
    icon: Dumbbell,
    color: 'text-emerald-600',
    description: 'Fitness, Sports Rules, Yoga & Health',
    gradient: 'from-emerald-500 to-teal-500'
  },
  [Subject.DRAWING]: {
    icon: Palette,
    color: 'text-pink-600',
    description: 'Sketching, Painting, Perspectives & Art History',
    gradient: 'from-pink-500 to-rose-500'
  },
  [Subject.TOPPER_GUIDE]: {
    icon: Trophy,
    color: 'text-amber-600',
    description: 'Study Hacks, Exam Strategies & Time Management',
    gradient: 'from-amber-400 to-yellow-500'
  }
};

export const SAMPLE_PROMPTS: Record<Subject, string[]> = {
  [Subject.MATHS]: ["Explain Pythagoras theorem visually", "How do I solve Quadratic Equations?", "What is Probability?", "Trigonometry basics"],
  [Subject.SCIENCE]: ["How does the Human Heart work?", "Photosynthesis process", "Periodic Table trends", "Structure of an Atom"],
  [Subject.PHYSICS]: ["Newton's Laws of Motion", "Explain Relativity simply", "How does Electricity work?", "Optics and Lenses"],
  [Subject.SOCIAL_SCIENCE]: ["French Revolution summary", "Indian Constitution key features", "Solar System geography", "Causes of WWI"],
  [Subject.ENGLISH]: ["Summary of 'The Road Not Taken'", "Active vs Passive Voice", "How to write a Formal Letter", "Figures of Speech"],
  [Subject.KANNADA]: ["ಕರ್ನಾಟಕದ ಇತಿಹಾಸವನ್ನು ವಿವರಿಸಿ", "ಬಸವಣ್ಣನವರ ವಚನಗಳು", "ಕನ್ನಡ ವ್ಯಾಕರಣ ಮೂಲಗಳು", "ಕುಪ್ಪಳ್ಳಿ ವೆಂಕಟಪ್ಪ ಪುಟ್ಟಪ್ಪ (ಕುವೆಂಪು)"],
  [Subject.HINDI]: ["Kabir Ke Dohe meaning", "Hindi Vyakaran - Sangya", "Summary of Premchand's stories", "Formal Letter in Hindi"],
  [Subject.AI_LEARNING]: ["What is Artificial Intelligence?", "Basics of Python coding", "How do Neural Networks work?", "Future of Robots"],
  [Subject.PHYSICAL_EDUCATION]: ["Benefits of Yoga", "Rules of Cricket", "Balanced Diet plan", "Importance of warm-up"],
  [Subject.DRAWING]: ["How to draw a human face", "Perspective drawing basics", "Color theory explained", "Shading techniques"],
  [Subject.TOPPER_GUIDE]: ["How to make a study timetable", "Tips to focus better", "Exam stress management", "How to take effective notes"]
};

export const LANGUAGES_LIST: {code: AppLanguage, name: string, nativeName: string}[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
];

export const STATE_BOARDS = [
  "CBSE (Central Board)",
  "ICSE (Indian Certificate)",
  "Karnataka State Board",
  "Maharashtra State Board",
  "Tamil Nadu State Board",
  "Andhra Pradesh State Board",
  "Telangana State Board",
  "Kerala State Board",
  "West Bengal State Board",
  "Uttar Pradesh State Board",
  "Rajasthan State Board",
  "Gujarat State Board",
  "Madhya Pradesh State Board",
  "Bihar State Board",
  "NIOS (Open School)"
];

// Simplified translations for core UI. 
// For new languages, we fall back to English for UI labels, but AI will speak the language.
const defaultEn = {
    welcomeTitle: "Master any subject with AI & Visuals",
    welcomeSubtitle: "Your personal high school tutor. Select a subject to start learning.",
    loginTitle: "Welcome to Niru.Ai",
    loginSubtitle: "Sign in to start your learning journey",
    googleLogin: "Sign in with Google",
    changeSubject: "Change Subject",
    typePlaceholder: "Ask about...",
    takeQuiz: "Take a Quiz",
    subjects: "Subjects",
    settings: "Settings",
    language: "Language",
    upgradeToPro: "Upgrade to Pro",
    proBadge: "PRO",
    freeBadge: "FREE",
    poweredBy: "Powered by Gemini and ChatGPT",
    subscriptionTitle: "Niru.Ai Pro",
    subscriptionDesc: "Unlock unlimited queries and advanced visual explanations.",
    payButton: "Pay ₹1 via UPI",
    verifyInfo: "Niru.Ai can make mistakes. Verify important information.",
    logout: "Logout",
    thinking: "Thinking...",
    editName: "Edit Name",
    save: "Save",
    cancel: "Cancel",
    selectBoard: "Select your Education Board",
    leaderboard: "Leaderboard",
    points: "Points"
};

export const TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  en: defaultEn,
  kn: {
    ...defaultEn,
    welcomeTitle: "AI ಮತ್ತು ದೃಶ್ಯಗಳೊಂದಿಗೆ ಯಾವುದೇ ವಿಷಯವನ್ನು ಕರಗತ ಮಾಡಿಕೊಳ್ಳಿ",
    welcomeSubtitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಪ್ರೌಢಶಾಲಾ ಬೋಧಕ. ಕಲಿಯಲು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    loginTitle: "Niru.Ai ಗೆ ಸುಸ್ವಾಗತ",
    loginSubtitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ",
    googleLogin: "Google ನೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
    changeSubject: "ವಿಷಯವನ್ನು ಬದಲಾಯಿಸಿ",
    typePlaceholder: "ಕೇಳಿ...",
    takeQuiz: "ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ",
    subjects: "ವಿಷಯಗಳು",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    language: "ಭಾಷೆ",
    upgradeToPro: "ಪ್ರೊ ಗೆ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡಿ",
    proBadge: "ಪ್ರೊ",
    freeBadge: "ಉಚಿತ",
    poweredBy: "ಜೆಮಿನಿ ಮತ್ತು ಚಾಟ್‌ಜಿಪಿಟಿ ಆಧಾರಿತ",
    subscriptionTitle: "Niru.Ai ಪ್ರೊ",
    subscriptionDesc: "ಅನಿಯಮಿತ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಸುಧಾರಿತ ದೃಶ್ಯ ವಿವರಣೆಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಿ.",
    payButton: "UPI ಮೂಲಕ ₹1 ಪಾವತಿಸಿ",
    verifyInfo: "Niru.Ai ತಪ್ಪುಗಳನ್ನು ಮಾಡಬಹುದು. ಪ್ರಮುಖ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    logout: "ಲಾಗ್ ಔಟ್",
    thinking: "ಆಲೋಚಿಸಲಾಗುತ್ತಿದೆ...",
    editName: "ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ",
    save: "ಉಳಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    selectBoard: "ನಿಮ್ಮ ಶಿಕ್ಷಣ ಮಂಡಳಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    leaderboard: "ಲೀಡರ್‌ಬೋರ್ಡ್",
    points: "ಅಂಕಗಳು"
  },
  hi: {
    ...defaultEn,
    welcomeTitle: "AI और दृश्यों के साथ किसी भी विषय में महारत हासिल करें",
    welcomeSubtitle: "आपका व्यक्तिगत हाई स्कूल ट्यूटर। सीखने के लिए एक विषय चुनें।",
    loginTitle: "Niru.Ai में आपका स्वागत है",
    loginSubtitle: "अपनी सीखने की यात्रा शुरू करने के लिए साइन इन करें",
    googleLogin: "Google के साथ साइन इन करें",
    changeSubject: "विषय बदलें",
    typePlaceholder: "पूछें...",
    takeQuiz: "क्विज़ लें",
    subjects: "विषय",
    settings: "सेटिंग्स",
    language: "भाषा",
    upgradeToPro: "प्रो में अपग्रेड करें",
    proBadge: "प्रो",
    freeBadge: "मुफ़्त",
    poweredBy: "जेमिनी और चैटजीपीटी द्वारा संचालित",
    subscriptionTitle: "Niru.Ai प्रो",
    subscriptionDesc: "असीमित प्रश्नों और उन्नत दृश्य स्पष्टीकरणों को अनलॉक करें।",
    payButton: "UPI के माध्यम से ₹1 का भुगतान करें",
    verifyInfo: "Niru.Ai गलतियाँ कर सकता है। महत्वपूर्ण जानकारी की पुष्टि करें।",
    logout: "लॉग आउट",
    thinking: "सोच रहा हूँ...",
    editName: "नाम बदलें",
    save: "सहेजें",
    cancel: "रद्द करें",
    selectBoard: "अपना शिक्षा बोर्ड चुनें",
    leaderboard: "लीडरबोर्ड",
    points: "अंक"
  },
  // Other languages fall back to English structure for UI labels to save space, 
  // but the 'Language' state will drive the AI response language.
  ta: defaultEn,
  te: defaultEn,
  ml: defaultEn,
  mr: defaultEn,
  bn: defaultEn,
  gu: defaultEn,
  pa: defaultEn,
  or: defaultEn
};
