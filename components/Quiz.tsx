
import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS, IMAGES, EXPERT_DATA } from '../constants';
import { ChevronRight } from 'lucide-react';

interface QuizProps {
  onFinish: (answers: string[]) => void;
  onSkip: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onFinish, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const totalSteps = QUIZ_QUESTIONS.length;

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsAnalyzing(true);
    }
  };

  useEffect(() => {
    if (isAnalyzing) {
      let interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => onFinish(answers), 800);
            return 100;
          }
          return prev + 5;
        });
      }, 120);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing, answers, onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
      {/* Background Hero Preview Blur (Site context) */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center pointer-events-none" 
        style={{ backgroundImage: `url(${IMAGES.hero})` }} 
      />
      
      {/* Hero Name - Persistent and minimalist */}
      <div className="absolute top-6 left-0 right-0 text-center z-20 pointer-events-none">
        <h2 className="font-serif text-[#d4af37] text-xs tracking-[0.4em] uppercase opacity-70">Dra. {EXPERT_DATA.name}</h2>
      </div>

      <div className="relative z-10 w-full max-w-sm bg-black/60 backdrop-blur-2xl rounded-[2rem] border border-white/10 p-6 shadow-2xl flex flex-col items-center">
        
        {/* Floating Hero Image - More compact for mobile */}
        <div className="absolute -top-12 w-24 h-24 rounded-2xl border-2 border-[#d4af37] p-1 overflow-hidden shadow-2xl animate-float bg-[#0a0a0a]">
          <img src={IMAGES.hero} alt={EXPERT_DATA.name} className="w-full h-full object-cover grayscale-[10%]" />
        </div>

        <div className="mt-12 w-full flex flex-col">
          {!isAnalyzing ? (
            <div className="flex flex-col">
              {/* Progress Indicator */}
              <div className="mb-6 space-y-2">
                <div className="flex justify-between text-[9px] uppercase tracking-widest text-gray-500 font-black">
                  <span>Avaliação</span>
                  <span>{currentStep + 1}/{totalSteps}</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full gold-gradient transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Text - Balanced size */}
              <div key={currentStep} className="animate-in fade-in slide-in-from-right duration-500">
                <h3 className="text-xl font-serif text-white text-center leading-tight mb-6">
                  {QUIZ_QUESTIONS[currentStep].question}
                </h3>

                {/* Options - Tighter spacing for mobile */}
                <div className="grid gap-2 mb-6">
                  {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(option)}
                      className="w-full py-3.5 px-5 bg-white/5 border border-white/10 hover:border-[#d4af37]/50 text-white rounded-xl text-left transition-all active:scale-95 flex items-center justify-between group"
                    >
                      <span className="text-sm font-light leading-tight">{option}</span>
                      <ChevronRight size={14} className="text-[#d4af37] opacity-40 group-hover:opacity-100 shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <button 
                onClick={onSkip}
                className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] hover:text-white transition-colors text-center pb-2"
              >
                Pular para o site
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="relative w-20 h-20">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="3" fill="transparent" className="text-white/5" />
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="#d4af37"
                    strokeWidth="3"
                    fill="transparent"
                    strokeDasharray={226}
                    strokeDashoffset={226 - (226 * progress) / 100}
                    className="transition-all duration-150 ease-linear"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-white font-bold text-sm">{progress}%</span>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-[#d4af37] font-serif text-lg italic mb-1 tracking-wide">Analisando</h4>
                <p className="text-gray-500 text-[9px] uppercase tracking-[0.3em] font-black">Personalizando seu plano</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
