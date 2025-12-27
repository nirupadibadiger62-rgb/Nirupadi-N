
import React from 'react';
import { Check, X, Sparkles, Zap, Smartphone, Mail } from 'lucide-react';

interface SubscriptionModalProps {
  onClose: () => void;
  onSubscribe: () => void;
  translations: Record<string, string>;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ onClose, onSubscribe, translations }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500"></div>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/30 text-white rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>
        
        <div className="pt-16 px-6 pb-8 text-center relative z-0">
          <div className="mx-auto w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-4 transform rotate-3">
             <Zap size={40} className="text-amber-500 fill-amber-500" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{translations.subscriptionTitle}</h2>
          <p className="text-gray-500 mb-6 text-sm">{translations.subscriptionDesc}</p>
          
          <div className="bg-indigo-50 rounded-xl p-4 mb-6 border border-indigo-100">
             <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-bold text-indigo-700">₹1</span>
                <span className="text-gray-500">/ Month</span>
             </div>
             <div className="mt-2 pt-2 border-t border-indigo-100 text-xs text-indigo-600 font-medium flex flex-col items-center space-y-1">
                <span className="flex items-center gap-1"><Smartphone size={12}/> Google Pay / UPI</span>
                <span className="text-lg font-bold select-all">8867469630</span>
                <span className="text-[10px] text-gray-500 font-bold">NIRUPADI N</span>
                <span className="flex items-center gap-1 text-[10px] text-gray-400 select-all">
                    <Mail size={10} /> nirupadibadiger62@gmail.com
                </span>
             </div>
          </div>
          
          <div className="space-y-3 mb-8 text-left">
            {[
              "Unlimited AI Lessons",
              "HD Visual Explanations",
              "Advanced Quizzes",
              "Leaderboard Access",
              "Priority Support"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                <div className="p-1 rounded-full bg-green-100 text-green-600">
                  <Check size={12} />
                </div>
                {feature}
              </div>
            ))}
          </div>
          
          <button
            onClick={onSubscribe}
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/30 transform transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            {translations.payButton}
          </button>
          <p className="mt-4 text-xs text-gray-400">
            Clicking pay simulates a successful transaction for this demo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
