import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { MessageCircle, Clock, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-16 md:py-24 px-4">
      <FadeIn className="max-w-4xl mx-auto">
        <div className="relative rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-6 md:p-16 text-center overflow-hidden">
          
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-40 md:w-64 h-40 md:h-64 bg-accent/10 rounded-full blur-[60px] md:blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 w-40 md:w-64 h-40 md:h-64 bg-blue-600/10 rounded-full blur-[60px] md:blur-[80px]"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6">
              Pronto para <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">transformar</span> suas vendas?
            </h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8 md:mb-10">
              Vamos criar imagens que destacam seus produtos da concorrência.
              Orçamento rápido e sem compromisso.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 mb-8 md:mb-10 text-sm text-gray-400">
               <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                 <Clock size={16} className="text-green-400" /> Resposta em 5 min
               </div>
               <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                 <CheckCircle size={16} className="text-blue-400" /> Orçamento Grátis
               </div>
            </div>

            <a 
              href="https://wa.me/5519994772654?text=Ol%C3%A1%20David!%20Vim%20pelo%20site." 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto gap-3 bg-accent hover:bg-accent-light text-white text-base md:text-lg font-bold px-8 py-4 rounded-2xl shadow-xl shadow-accent/25 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle size={24} />
              Falar no WhatsApp Agora
            </a>

            <p className="mt-8 text-xs text-gray-600">
              Atendimento de Segunda a Sábado
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};