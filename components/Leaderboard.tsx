
import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, GraduationCap } from 'lucide-react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentUserParams: { id: string; name: string; points: number; avatar: string };
  onClose: () => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ entries, currentUserParams, onClose }) => {
  // Merge current user if not in top list for display purposes (optional)
  const sortedEntries = [...entries].sort((a, b) => b.points - a.points);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full flex flex-col max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-6 text-white text-center relative">
            <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 p-1 rounded-full hover:bg-white/30 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <Trophy className="mx-auto mb-2 text-yellow-100" size={48} />
            <h2 className="text-2xl font-bold">Leaderboard</h2>
            <p className="text-yellow-100 text-sm">Top performing students</p>
            
            <div className="mt-4 bg-white/20 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src={currentUserParams.avatar} alt="Me" className="w-10 h-10 rounded-full border-2 border-white" />
                    <div className="text-left">
                        <p className="font-bold text-sm">You</p>
                        <p className="text-xs opacity-90">{currentUserParams.points} pts</p>
                    </div>
                </div>
                <div className="text-lg font-bold"># --</div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {sortedEntries.map((entry, index) => (
                <div key={entry.id} className={`flex items-center gap-4 p-3 rounded-xl border ${index < 3 ? 'bg-yellow-50 border-yellow-100' : 'bg-white border-gray-100'}`}>
                    <div className="font-bold text-gray-400 w-6 text-center">
                        {index === 0 ? <Medal className="text-yellow-500 mx-auto" size={24} /> : 
                         index === 1 ? <Medal className="text-gray-400 mx-auto" size={20} /> :
                         index === 2 ? <Medal className="text-amber-600 mx-auto" size={20} /> :
                         index + 1}
                    </div>
                    <img src={entry.avatar} alt={entry.name} className="w-10 h-10 rounded-full bg-gray-200" />
                    <div className="flex-1">
                        <p className="font-bold text-gray-800 text-sm">{entry.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                            <GraduationCap size={10} /> {entry.board.split(' ')[0]}
                        </p>
                    </div>
                    <div className="font-bold text-indigo-600 text-sm">{entry.points} pts</div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
