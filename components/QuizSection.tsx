
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizSectionProps {
  quiz: QuizQuestion[];
}

const QuizSection: React.FC<QuizSectionProps> = ({ quiz }) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleOptionSelect = (qIdx: number, option: string) => {
    if (showResults) return;
    setUserAnswers(prev => ({ ...prev, [qIdx]: option }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswer) score++;
    });
    return score;
  };

  const isComplete = Object.keys(userAnswers).length === quiz.length;

  return (
    <section className="mb-20 space-y-10">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Quiz</h2>
        <p className="text-slate-500 font-medium">Test your understanding of the central themes and insights.</p>
      </div>

      <div className="grid gap-8">
        {quiz.map((q, qIdx) => (
          <div 
            key={qIdx} 
            className={`bg-white rounded-[2rem] p-8 md:p-10 border transition-all duration-500 ${
              showResults 
                ? (userAnswers[qIdx] === q.correctAnswer ? 'border-emerald-200 bg-emerald-50/20' : 'border-rose-200 bg-rose-50/20')
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-start gap-6 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-lg shadow-slate-900/10">
                {qIdx + 1}
              </div>
              <h4 className="text-xl font-bold text-slate-800 leading-snug pt-1">
                {q.question}
              </h4>
            </div>

            <div className="grid gap-3 ml-0 md:ml-16">
              {q.options.map((option, oIdx) => {
                const isSelected = userAnswers[qIdx] === option;
                const isCorrect = option === q.correctAnswer;
                const revealCorrect = showResults && isCorrect;
                const revealWrong = showResults && isSelected && !isCorrect;

                let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-teal-400 hover:bg-teal-50/30";
                if (isSelected && !showResults) btnStyle = "bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/20";
                if (revealCorrect) btnStyle = "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/10";
                if (revealWrong) btnStyle = "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/30 ring-4 ring-rose-500/10 opacity-80";
                if (showResults && !isSelected && !isCorrect) btnStyle = "bg-slate-50 border-slate-100 text-slate-400 grayscale opacity-60";

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleOptionSelect(qIdx, option)}
                    disabled={showResults}
                    className={`group relative w-full text-left px-6 py-5 rounded-2xl border-2 font-bold transition-all duration-200 flex items-center gap-4 ${btnStyle}`}
                  >
                    <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'border-current' : 'border-slate-300 group-hover:border-teal-400'
                    }`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-current"></div>}
                    </span>
                    <span className="flex-1">{option}</span>
                    
                    {revealCorrect && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!showResults ? (
        <div className="flex flex-col items-center gap-4 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            onClick={() => setShowResults(true)}
            disabled={!isComplete}
            className="px-12 py-5 bg-teal-600 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-teal-600/20 hover:bg-teal-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-95"
          >
            Submit Quiz
          </button>
          {!isComplete && (
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               Please answer all {quiz.length} questions
             </p>
          )}
        </div>
      ) : (
        <div className="mt-12 p-10 bg-white rounded-[3rem] border-4 border-teal-500 shadow-2xl text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-slate-900 mb-2">Quiz Results</h3>
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-7xl font-black text-teal-600 tabular-nums">
                {calculateScore()}
              </span>
              <span className="text-3xl font-bold text-slate-300">/</span>
              <span className="text-5xl font-bold text-slate-400 tabular-nums">
                {quiz.length}
              </span>
            </div>
            
            <div className="max-w-md mx-auto mb-10">
              <p className="text-slate-600 font-medium leading-relaxed">
                {calculateScore() === quiz.length 
                  ? "Exceptional! You have a comprehensive grasp of this video's educational content."
                  : calculateScore() >= quiz.length / 2
                  ? "Great work. You've captured the main points but might want to re-review the tricky parts."
                  : "Keep studying. Educational content often requires multiple views to fully digest."}
              </p>
            </div>

            <button
              onClick={() => {
                setUserAnswers({});
                setShowResults(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl font-bold transition-all flex items-center gap-2 mx-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Retake Quiz
            </button>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      )}
    </section>
  );
};

export default QuizSection;
