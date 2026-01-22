
import React, { useState, useEffect } from 'react';
import { EXPERT_DATA, IMAGES } from '../constants';
import { 
  Instagram, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  MessageCircle,
  Clock,
  ChevronRight,
  Menu,
  X,
  Play
} from 'lucide-react';

const MainSite: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;
        if (revealTop < windowHeight - revealPoint) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Sobre Mim', href: '#sobre' },
    { label: 'Prova Visual', href: '#resultados' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Localização', href: '#onde' },
  ];

  return (
    <div className="bg-[#ffffff] text-[#1a1a1a] selection:bg-[#d4af37]/30">
      
      {/* HEADER / NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-[60] glass-light border-b border-gray-100 px-5 md:px-10 py-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-lg md:text-xl font-black tracking-tighter gold-text leading-none">Tamiris Barra</span>
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gray-400 font-bold mt-1">Biomédica Esteta</span>
        </div>
        
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-[11px] uppercase tracking-widest font-bold hover:text-[#d4af37] transition-colors">{link.label}</a>
          ))}
          <a href={EXPERT_DATA.whatsapp} className="gold-gradient px-8 py-3 rounded-full text-xs font-bold text-black uppercase shadow-lg shadow-[#d4af37]/20 hover:scale-105 transition-all">Agendar</a>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-900 bg-gray-50 rounded-full active:scale-90 transition-transform">
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[55] bg-white flex flex-col pt-28 px-8 space-y-6 md:hidden animate-in fade-in slide-in-from-right duration-500">
           {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif italic border-b border-gray-100 pb-4 flex justify-between items-center">
              {link.label} <ChevronRight size={20} className="text-[#d4af37]" />
            </a>
          ))}
          <div className="pt-4">
            <a href={EXPERT_DATA.whatsapp} className="gold-gradient w-full py-5 rounded-2xl text-center font-bold text-lg shadow-xl block active:scale-95 transition-transform">WHATSAPP PRIORITÁRIO</a>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="inicio" className="relative pt-24 md:pt-40 min-h-[85vh] md:min-h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden">
        <div className="w-full md:w-1/2 px-6 md:pl-24 z-10 text-center md:text-left">
          <div className="reveal active">
            <span className="inline-block px-4 py-1 bg-[#f9e29d]/40 text-black text-[9px] font-bold tracking-[0.3em] uppercase rounded-full mb-6">
              Exclusividade & Naturalidade
            </span>
            <h1 className="text-4xl md:text-8xl font-serif font-light leading-tight mb-6">
              Eu sou a <br/>
              <span className="gold-text italic">Dra. Tamiris</span>
            </h1>
            <p className="text-sm md:text-xl text-gray-500 font-light mb-10 max-w-sm md:max-w-lg mx-auto md:mx-0 leading-relaxed">
              Realçando sua beleza única com técnicas avançadas e um olhar que entende sua essência.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <a 
                href={EXPERT_DATA.whatsapp} 
                className="gold-gradient w-full md:w-auto px-8 md:px-12 py-5 rounded-full text-black font-bold text-base md:text-lg shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                AGENDAR CONSULTA NO WHATSAPP
              </a>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 mt-12 md:mt-0 relative h-[50vh] md:h-screen">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-l md:from-white md:via-transparent z-10" />
          <img 
            src={IMAGES.hero} 
            alt="Dra. Tamiris Barra" 
            className="w-full h-full object-cover object-top md:object-center grayscale-[5%] hover:grayscale-0 transition-all duration-1000" 
          />
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-20 md:py-32 bg-[#0a0a0a] text-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-10 md:gap-20 items-center">
          <div className="w-full md:w-1/2 reveal">
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 aspect-[9/16] md:aspect-video">
              <video 
                src={IMAGES.video} 
                autoPlay muted loop playsInline 
                className="w-full h-full object-cover brightness-90"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <div className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <Play fill="white" size={20} className="ml-1 text-white" />
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6 reveal text-center md:text-left">
            <h2 className="text-3xl md:text-6xl font-serif italic text-[#d4af37]">Beleza em Movimento</h2>
            <p className="text-base md:text-xl text-gray-400 font-light leading-relaxed">
              Descubra como a sensibilidade se une à técnica para criar resultados que são sentidos na pele e refletidos no espelho.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
               <div className="h-[1px] w-12 bg-[#d4af37]" />
               <span className="text-[9px] uppercase font-black tracking-[0.3em] text-[#d4af37]">Técnica & Propósito</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / QUEM SOU EU */}
      <section id="sobre" className="py-20 md:py-32 px-6 bg-[#fcfcfc]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="relative reveal">
             <div className="rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100">
                <img src={IMAGES.bio} alt="Dra. Tamiris em Atendimento" className="w-full" />
             </div>
             <div className="absolute -bottom-6 -right-4 bg-white p-6 md:p-10 rounded-2xl md:rounded-[2rem] border border-gray-50 shadow-2xl hidden sm:block">
                <p className="text-4xl md:text-5xl font-serif italic text-[#d4af37] mb-1">8+</p>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 font-black">Anos de Experiência</p>
             </div>
          </div>
          <div className="space-y-8 reveal text-center md:text-left">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#d4af37] tracking-[0.3em] uppercase">Excelência Clínica</span>
              <h2 className="text-3xl md:text-6xl font-serif leading-tight italic">Ciência e cuidado <br className="hidden md:block"/> para sua segurança.</h2>
            </div>
            <p className="text-base md:text-lg text-gray-600 font-light leading-relaxed">
              Minha missão é polir seus traços, preservando o que te torna única. Com o Método Barra, cada procedimento é um passo em direção à sua versão mais confiante.
            </p>
            <div className="flex flex-col gap-4 text-sm font-medium text-gray-700 max-w-sm mx-auto md:mx-0">
               {[
                 "Produtos de Elite Mundial",
                 "Protocolos Progressivos",
                 "Atendimento Pessoal",
                 "Acompanhamento Premium"
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-[#d4af37] shrink-0" />
                    <span className="text-left">{text}</span>
                 </div>
               ))}
            </div>
            <a href={EXPERT_DATA.whatsapp} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 border-[#d4af37] pb-2 active:gap-4 transition-all">
              Agende sua avaliação <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY / RESULTADOS REAIS */}
      <section id="resultados" className="py-20 md:py-32 px-5 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-20 reveal">
          <h2 className="text-4xl md:text-7xl font-serif mb-4 italic">Harmonização <span className="text-[#d4af37] not-italic">&hearts;</span></h2>
          <p className="text-sm md:text-lg text-gray-400 font-light italic">
            Transformações guiadas pela naturalidade.
          </p>
        </div>

        {/* Masonry-style layout for mobile and desktop */}
        <div className="columns-2 md:columns-4 lg:columns-5 gap-3 md:gap-4 space-y-3 md:space-y-4 max-w-screen-2xl mx-auto reveal">
          {IMAGES.gallery.map((img, i) => (
            <div 
              key={i} 
              className="relative group cursor-pointer break-inside-avoid rounded-2xl md:rounded-3xl overflow-hidden shadow-sm border border-gray-50 active:scale-[0.98] transition-transform"
              onClick={() => setActiveImage(img)}
            >
              <img src={img} alt={`Transformação ${i+1}`} className="w-full h-auto" loading="lazy" />
              <div className="absolute inset-0 bg-black/10 opacity-0 md:group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <Search className="text-white hidden md:block" size={24} />
              </div>
            </div>
          ))}
        </div>
        
        {/* MOBILE OPTIMIZED CTA AREA */}
        <div className="text-center mt-12 md:mt-20 reveal px-4">
          <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] text-gray-400 font-bold mb-8 leading-loose">
            * Resultados individuais. <br className="md:hidden" /> Recomendamos avaliação prévia.
          </p>
          <a 
            href={EXPERT_DATA.whatsapp} 
            className="gold-gradient w-full md:w-auto inline-block px-10 py-5 rounded-full text-black font-bold text-base md:text-lg shadow-xl shadow-[#d4af37]/20 active:scale-95 transition-all"
          >
            QUERO UM RESULTADO ASSIM
          </a>
        </div>
      </section>

      {/* LIGHTBOX */}
      {activeImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={() => setActiveImage(null)}>
           <button className="absolute top-6 right-6 text-white p-2 bg-white/10 rounded-full"><X size={24} /></button>
           <img src={activeImage} className="max-h-[80vh] max-w-full rounded-lg shadow-2xl animate-in zoom-in duration-300" />
        </div>
      )}

      {/* WHY TRUST / CARDS */}
      <section id="diferenciais" className="py-20 md:py-32 px-6 bg-[#fafafa]">
         <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {[
              { icon: <ShieldCheck size={28} />, title: "Segurança", desc: "Protocolos rigorosos para sua total tranquilidade." },
              { icon: <Sparkles size={28} />, title: "Essência", desc: "Resultados que preservam sua identidade natural." },
              { icon: <Clock size={28} />, title: "Dedicação", desc: "Tempo exclusivo reservado para o seu atendimento." },
              { icon: <CheckCircle2 size={28} />, title: "VIP", desc: "Acompanhamento detalhado em todas as etapas." },
              { icon: <MessageCircle size={28} />, title: "Proximidade", desc: "Canal direto para dúvidas e suporte pós-procedimento." },
              { icon: <Search size={28} />, title: "Precisão", desc: "Análise facial detalhada para harmonia perfeita." }
            ].map((card, i) => (
              <div key={i} className="reveal p-8 md:p-10 bg-white rounded-3xl border border-gray-50 shadow-lg hover:shadow-xl transition-all">
                 <div className="text-[#d4af37] mb-6">{card.icon}</div>
                 <h3 className="text-xl md:text-2xl font-serif font-bold mb-3">{card.title}</h3>
                 <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed">{card.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-32 px-6 max-w-5xl mx-auto text-center reveal">
         <span className="text-[10px] font-black text-[#d4af37] tracking-[0.4em] uppercase mb-4 block">Processo Exclusivo</span>
         <h2 className="text-3xl md:text-6xl font-serif mb-16 italic">Sua jornada em 3 passos</h2>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="absolute top-8 left-0 right-0 h-[1px] bg-gray-100 hidden md:block" />
            {[
              { num: "01", title: "Conexão", desc: "Iniciamos seu atendimento personalizado via WhatsApp." },
              { num: "02", title: "Avaliação", desc: "Planejamos cada detalhe com foco nos seus desejos." },
              { num: "03", title: "Realce", desc: "Executamos o procedimento com excelência e conforto." }
            ].map((step, i) => (
              <div key={i} className="relative pt-4">
                 <div className="w-10 h-10 md:w-12 md:h-12 bg-[#d4af37] text-white rounded-full flex items-center justify-center font-bold mx-auto mb-6 shadow-lg shadow-[#d4af37]/20 ring-4 md:ring-8 ring-white">{step.num}</div>
                 <h3 className="text-lg md:text-xl font-bold mb-3">{step.title}</h3>
                 <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* VOICES / TESTIMONIALS */}
      <section className="py-20 md:py-32 bg-black text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 reveal text-center md:text-left">
            <h2 className="text-4xl md:text-7xl font-serif italic text-[#d4af37]">Depoimentos</h2>
            <div className="flex gap-4 items-center">
              <div className="w-8 md:w-12 h-[1px] bg-white/20" />
              <span className="text-[9px] uppercase font-bold tracking-widest text-gray-500 italic">Dra. Tamiris Barra</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 reveal">
             {IMAGES.testimonials.map((t, i) => (
               <div key={i} className="rounded-2xl overflow-hidden shadow-2xl border border-white/5 grayscale md:hover:grayscale-0 transition-all duration-700">
                 <img src={t} alt="Paciente Satisfeita" className="w-full h-auto" />
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-40 px-6 bg-white text-center relative overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 gold-gradient opacity-[0.05] blur-[80px] rounded-full" />
         <div className="max-w-4xl mx-auto space-y-10 reveal">
            <div className="w-24 h-24 mx-auto rounded-[1.5rem] border-2 border-[#d4af37] p-1 overflow-hidden shadow-2xl animate-float">
              <img src={IMAGES.hero} alt="Dra. Tamiris Barra" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-4xl md:text-8xl font-serif italic leading-tight">Escolha o seu <br/> melhor momento.</h2>
            <p className="text-base md:text-2xl text-gray-400 font-light max-w-xl mx-auto italic">
              "A beleza verdadeira é um estado de espírito. Vamos refletir o seu melhor?"
            </p>
            <div className="flex flex-col gap-4 items-center">
              <a 
                href={EXPERT_DATA.whatsapp} 
                className="gold-gradient w-full md:w-auto px-12 md:px-16 py-6 rounded-3xl text-black font-black text-lg md:text-xl shadow-2xl shadow-[#d4af37]/30 active:scale-95 transition-all"
              >
                AGENDAR AGORA
              </a>
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#d4af37]">Atendimento Personalizado</span>
            </div>
         </div>
      </section>

      {/* FOOTER & MAPA */}
      <footer id="onde" className="py-20 md:py-32 bg-[#fafafa] border-t border-gray-100 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          <div className="space-y-10 reveal">
            <div className="flex flex-col">
              <span className="font-serif text-4xl font-black gold-text">Dra. Tamiris</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-gray-300 font-black mt-2">{EXPERT_DATA.profession} | {EXPERT_DATA.crbm}</span>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4 text-gray-600">
                <MapPin className="text-[#d4af37] shrink-0" size={24} />
                <div className="text-sm md:text-base">
                  <p className="font-bold text-gray-800 mb-1">Porto Alegre, RS</p>
                  <p className="text-gray-400 italic leading-relaxed">Localização premium com atendimento reservado e exclusivo.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <a href={EXPERT_DATA.instagram} target="_blank" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#d4af37] active:bg-[#d4af37] active:text-white transition-all">
                    <Instagram size={20} />
                 </a>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">@dratamirisbarra</span>
              </div>
            </div>

            <div className="pt-4">
              <span className="font-signature text-5xl text-[#d4af37] opacity-60">Tamiris Barra</span>
            </div>
          </div>

          <div className="reveal h-[350px] md:h-[500px] w-full rounded-3xl overflow-hidden border border-gray-100 shadow-xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110538.56385315357!2d-51.27891845112304!3d-30.040415300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951977fd4d1d6001%3A0x6338b2585f43503d!2sPorto%20Alegre%2C%20RS!5e0!3m2!1spt-BR!2sbr!4v1711234567890!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] md:text-[9px] text-gray-400 font-black tracking-[0.2em] uppercase text-center">
          <p>© 2024 Dra. Tamiris Barra. Todos os direitos reservados.</p>
          <p className="italic">Beleza e Ciência com Propósito.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainSite;
