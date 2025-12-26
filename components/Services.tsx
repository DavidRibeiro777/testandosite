import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { CheckCircle2, ShoppingBag, Laptop, Shirt, Home, Dumbbell, Baby } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="segmentos" className="py-16 md:py-24 bg-black/50">
      <div className="mx-auto max-w-7xl px-4">
        
        {/* Segmentos Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 md:mb-32">
          <FadeIn>
            <span className="text-accent font-bold tracking-wider uppercase text-sm">O que eu faço</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
              Imagens estratégicas que <span className="text-accent">aumentam o desejo</span>
            </h2>
            <ul className="space-y-4">
              {[
                "Destaque de benefícios e detalhes do produto",
                "Transformação de fotos simples em anúncios profissionais",
                "Montagem de kits e composições",
                "Formatos otimizados para cada plataforma"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                  <CheckCircle2 className="text-accent shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          
          <FadeIn direction='left'>
            <div className="grid grid-cols-2 gap-3 md:gap-4 mt-8 lg:mt-0">
              <div className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden bg-card border border-white/5 group">
                <img src="imagens/servicos-1.jpg" alt="Tech" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-white/5 group">
                 <img src="imagens/servicos-2.jpg" alt="Tool" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-card border border-white/5 group">
                 <img src="imagens/servicos-3.jpg" alt="Gadget" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Nichos Grid */}
        <div id="nichos">
          <div className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
            <FadeIn>
              <h2 className="text-2xl md:text-4xl font-bold mb-4">Atendo <span className="text-accent">todos os nichos</span></h2>
              <p className="text-sm md:text-base text-gray-400">Design adaptado à linguagem visual do seu público alvo.</p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {[
              { icon: Shirt, label: "Moda" },
              { icon: Laptop, label: "Eletrônicos" },
              { icon: ShoppingBag, label: "Beleza" },
              { icon: Home, label: "Casa" },
              { icon: Dumbbell, label: "Esportes" },
              { icon: Baby, label: "Infantil" },
            ].map((niche, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <div className="flex flex-col items-center justify-center p-4 md:p-6 rounded-2xl bg-card border border-white/5 hover:border-accent/50 transition-all hover:-translate-y-1 group cursor-default">
                  <div className="p-3 rounded-full bg-accent/10 text-accent mb-3 group-hover:bg-accent group-hover:text-white transition-colors">
                    <niche.icon size={20} className="md:w-6 md:h-6" />
                  </div>
                  <span className="font-medium text-xs md:text-sm text-gray-300 group-hover:text-white">{niche.label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};