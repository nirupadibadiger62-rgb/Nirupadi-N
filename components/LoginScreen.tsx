
import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { STATE_BOARDS } from '../constants';

interface LoginScreenProps {
  onLogin: (board: string) => void;
  translations: Record<string, string>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, translations }) => {
  const [selectedBoard, setSelectedBoard] = useState(STATE_BOARDS[0]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-8 text-center">
          <div className="inline-flex p-4 rounded-full bg-white/20 mb-4 backdrop-blur-sm">
            <GraduationCap size={48} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{translations.loginTitle}</h1>
          <p className="text-indigo-100">{translations.loginSubtitle}</p>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{translations.selectBoard}</label>
            <select 
              value={selectedBoard} 
              onChange={(e) => setSelectedBoard(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            >
              {STATE_BOARDS.map(board => (
                <option key={board} value={board}>{board}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onLogin(selectedBoard)}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 border border-gray-300 rounded-xl hover:bg-gray-50 hover:shadow-md transition-all duration-200 group bg-white text-gray-700 font-medium text-lg"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>{translations.googleLogin}</span>
          </button>
          
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400">
               By continuing, you accept our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
