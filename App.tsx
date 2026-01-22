
import React, { useState } from 'react';
import Quiz from './components/Quiz';
import ResultPage from './components/ResultPage';
import MainSite from './components/MainSite';
import { IMAGES, EXPERT_DATA } from './constants';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

type View = 'initial' | 'quiz' | 'result' | 'site';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('initial');
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);

  if (currentView === 'initial') {
    return (
      <div className="min-h-screen bg-[#ffffff] flex flex-col items-center justify-center p-4 text-center overflow-hidden relative">
        {/* Background Elements - Subtis */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <img src={IMAGES.hero} alt="Background" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="absolute top-[-5%] right-[-5%] w-64 h-64 bg-[#d4af37]/10 blur-[80px] rounded-full" />
        <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 bg-[#d4af37]/10 blur-[80px] rounded-full" />

        <div className="z-10 max-w-sm w-full space-y-6 md:space-y-10 animate-in fade-in zoom-in duration-700">
           {/* Expert Profile Circle - Reduzido para mobile */}
           <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40">
              <div className="absolute inset-0 gold-gradient rounded-full animate-pulse opacity-10 blur-lg" />
              <div className="relative w-full h-full rounded-full border border-[#d4af37] p-1 overflow-hidden shadow-xl animate-float bg-white">
                <img src={IMAGES.hero} alt="Dra. Tamiris Barra" className="w-full h-full object-cover grayscale-[5%]" />
              </div>
           </div>
           
           <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#f9e29d]/20 text-black text-[9px] font-black tracking-[0.2em] uppercase rounded-full">
                <Sparkles size={10} className="text-[#d4af37]" /> Luxo & Exclusividade
              </span>
              <h1 className="font-serif text-3xl md:text-5xl font-light tracking-tight leading-tight px-2">
                Sua melhor versão em sua <br/>
                <span className="gold-text italic">essência real.</span>
              </h1>
              <p className="text-gray-400 font-light text-sm md:text-lg max-w-[250px] md:max-w-xs mx-auto italic leading-snug">
                Escolha como deseja iniciar sua jornada de beleza personalizada.
              </p>
           </div>

           <div className="flex flex-col gap-3 px-2">
             {/* CTA Principal - Quiz - Mais compacto */}
             <button 
               onClick={() => setCurrentView('quiz')}
               className="group relative w-full py-4 md:py-6 px-6 gold-gradient text-black font-black rounded-2xl md:rounded-[2rem] text-base md:text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 overflow-hidden"
             >
               <span className="relative z-10">✨ AVALIAÇÃO EXCLUSIVA</span>
               <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
             </button>
             
             {/* CTA Secundário - Site Direto */}
             <button 
               onClick={() => setCurrentView('site')}
               className="w-full py-3.5 md:py-5 px-6 bg-white border border-gray-100 text-gray-700 font-bold rounded-2xl md:rounded-[2rem] text-xs md:text-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-2 shadow-sm"
             >
               ENTRAR NO SITE <ArrowRight size={14} className="text-[#d4af37]" />
             </button>

             {/* WhatsApp Link Direto */}
             <div className="pt-2">
                <a 
                  href={EXPERT_DATA.whatsapp}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-gray-400 hover:text-black transition-colors text-[9px] font-black tracking-[0.1em] uppercase"
                >
                  <MessageCircle size={12} className="text-[#25D366]" /> Falar no WhatsApp agora
                </a>
             </div>
           </div>

           {/* Footer Signature - Discreta */}
           <div className="pt-4 opacity-30 scale-75">
              <span className="font-signature text-3xl text-[#d4af37]">Tamiris Barra</span>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {currentView === 'quiz' && (
        <Quiz 
          onFinish={(answers) => {
            setQuizAnswers(answers);
            setCurrentView('result');
          }} 
          onSkip={() => setCurrentView('site')}
        />
      )}
      {currentView === 'result' && (
        <ResultPage 
          answers={quizAnswers} 
          onContinue={() => setCurrentView('site')} 
        />
      )}
      {currentView === 'site' && (
        <MainSite />
      )}
    </div>
  );
};

export default App;
