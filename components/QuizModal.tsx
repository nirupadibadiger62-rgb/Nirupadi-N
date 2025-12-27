
import React, { useState } from 'react';
import { Quiz } from '../types';
import { CheckCircle, XCircle, RefreshCcw, Award, X } from 'lucide-react';

interface QuizModalProps {
  quiz: Quiz;
  onClose: (pointsEarned: number) => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ quiz, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [pointsCalculated, setPointsCalculated] = useState(false);

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === quiz.questions[currentQuestion].correctAnswerIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    // Simple point calculation: (Correct / Total) * Total Quiz Points
    const pointsEarned = Math.round((score / quiz.questions.length) * (quiz.points || 50));
    
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
        <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-500"></div>
            
            <div className="mb-6 inline-flex p-4 rounded-full bg-yellow-100 text-yellow-600">
                <Award size={48} />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
            <p className="text-gray-500 mb-6">Here is how you performed</p>
            
            <div className="text-5xl mb-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                {percentage}%
            </div>
            <p className="text-gray-600 mb-4 font-medium">
                You got {score} out of {quiz.questions.length} questions correct.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-8">
                <span className="text-yellow-700 font-bold text-lg">+ {pointsEarned} Points Added!</span>
            </div>
            
            <button 
                onClick={() => onClose(pointsEarned)}
                className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
                Continue Learning
            </button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <div>
                <h3 className="text-xl font-bold text-gray-800">{quiz.title}</h3>
                <p className="text-sm text-gray-500">Question {currentQuestion + 1} of {quiz.questions.length}</p>
            </div>
            <button onClick={() => onClose(0)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-8 leading-relaxed">
                {question.question}
            </h2>

            <div className="space-y-4">
                {question.options.map((option, index) => {
                    let btnClass = "w-full p-4 text-left rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ";
                    
                    if (selectedOption === null) {
                        btnClass += "border-gray-200 hover:border-indigo-500 hover:bg-indigo-50";
                    } else if (index === question.correctAnswerIndex) {
                        btnClass += "border-green-500 bg-green-50 text-green-800";
                    } else if (index === selectedOption) {
                        btnClass += "border-red-500 bg-red-50 text-red-800";
                    } else {
                        btnClass += "border-gray-200 opacity-50";
                    }

                    return (
                        <button 
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            disabled={selectedOption !== null}
                            className={btnClass}
                        >
                            <span className="text-lg font-medium">{option}</span>
                            {selectedOption !== null && index === question.correctAnswerIndex && (
                                <CheckCircle className="text-green-600" size={24} />
                            )}
                            {selectedOption !== null && index === selectedOption && index !== question.correctAnswerIndex && (
                                <XCircle className="text-red-600" size={24} />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Explanation */}
            {showExplanation && (
                <div className={`mt-8 p-6 rounded-xl border animate-fade-in ${
                    selectedOption === question.correctAnswerIndex 
                    ? 'bg-green-50 border-green-200 text-green-900' 
                    : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                }`}>
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                        {selectedOption === question.correctAnswerIndex ? 'Correct!' : 'Explanation:'}
                    </h4>
                    <p className="leading-relaxed">{question.explanation}</p>
                </div>
            )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
            <button 
                onClick={nextQuestion}
                disabled={selectedOption === null}
                className={`px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
                    selectedOption === null 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-500/30'
                }`}
            >
                {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default QuizModal;
