
import React from 'react';
import { IMAGES, EXPERT_DATA } from '../constants';

interface ResultPageProps {
  answers: string[];
  onContinue: () => void;
}

const ResultPage: React.FC<ResultPageProps> = ({ answers, onContinue }) => {
  const whatsappMsg = encodeURIComponent(
    `Olá Dra. Tamiris, concluí minha avaliação personalizada no site!\n\nMinhas respostas:\n1. ${answers[0]}\n2. ${answers[1]}\n3. ${answers[2]}\n4. ${answers[3]}\n\nO resultado deu "Perfil Compatível". Gostaria de agendar.`
  );

  const whatsappLink = `https://api.whatsapp.com/send?phone=5551998645407&text=${whatsappMsg}`;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6 text-white text-center overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] gold-gradient opacity-[0.03] blur-[120px] rounded-full" />

      <div className="z-10 w-full max-w-sm flex flex-col gap-8 animate-in zoom-in duration-1000">
        
        <header className="space-y-2">
          <p className="text-[#d4af37] text-[10px] font-bold tracking-[0.4em] uppercase">Resultado da Avaliação</p>
          <h1 className="text-3xl md:text-4xl font-serif italic">
            Perfil Compatível. <br/>
            <span className="text-[#d4af37] font-normal not-italic">Você é a Paciente ideal.</span>
          </h1>
        </header>

        {/* Hero Frame - Bust focus */}
        <div className="relative group">
          <div className="absolute -inset-1 gold-gradient opacity-20 blur-lg rounded-[2.5rem]" />
          <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
            <img src={IMAGES.hero} alt="Dra. Tamiris Barra" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <p className="text-sm md:text-base font-light leading-relaxed text-gray-200">
                "Com base nas suas respostas, o Método da <span className="text-[#d4af37] font-semibold">Dra. Tamiris Barra</span> consegue entregar exatamente a naturalidade e segurança que você procura."
              </p>
            </div>
          </div>
        </div>

        {/* Actions - Compact */}
        <div className="flex flex-col gap-3">
          <a 
            href={whatsappLink}
            target="_blank"
            className="w-full py-5 bg-[#d4af37] text-black font-bold rounded-2xl text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            1 - ENVIAR MINHA AVALIAÇÃO À DRA.
          </a>
          
          <a 
            href={EXPERT_DATA.whatsapp}
            target="_blank"
            className="w-full py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl text-sm hover:bg-white/10 transition-all"
          >
            2 - CHAMAR NO WHATSAPP SEM COMPROMISSO
          </a>

          <button 
            onClick={onContinue}
            className="w-full py-3 text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] hover:text-white transition-all underline underline-offset-4"
          >
            3 - NÃO ENVIAR E CONTINUAR NO SITE
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
