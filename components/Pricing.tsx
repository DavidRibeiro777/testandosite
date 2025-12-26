import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: "Essencial",
    price: "39,90",
    photos: 5,
    features: ["Tratamento profissional", "Exportação ideal", "Otimização visual"],
    link: "https://wa.me/5519994772654?text=Olá! Gostaria do Pacote Essencial."
  },
  {
    name: "Profissional",
    price: "64,90",
    photos: 10,
    features: ["Edição Completa", "Composições estratégicas", "Formatos variados", "Prioridade na entrega"],
    featured: true,
    link: "https://wa.me/5519994772654?text=Olá! Gostaria do Pacote Profissional."
  },
  {
    name: "Premium",
    price: "119,90",
    photos: 20,
    features: ["Edição de 20 imagens", "Montagens criativas", "Variações de cores/ângulos", "Suporte prioritário"],
    link: "https://wa.me/5519994772654?text=Olá! Gostaria do Pacote Premium."
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="investimento" className="py-16 md:py-24 bg-gradient-to-b from-transparent to-black/50">
      <div className="mx-auto max-w-7xl px-4">
        <FadeIn className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Planos sob medida</h2>
          <p className="text-sm md:text-base text-gray-400">Escolha o pacote ideal para seu momento.</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <FadeIn key={i} delay={i * 100} className={`relative rounded-3xl p-6 md:p-8 border ${plan.featured ? 'bg-card border-accent/50 shadow-2xl shadow-accent/10' : 'bg-card/50 border-white/5'} flex flex-col`}>
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg whitespace-nowrap">
                  Mais Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-300">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-bold text-white">R$ {plan.price}</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{plan.photos} fotos</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a 
                href={plan.link}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-3 rounded-xl font-bold text-center transition-all active:scale-95 ${
                  plan.featured 
                    ? 'bg-white text-black hover:bg-gray-200' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Escolher Plano
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Special Offer */}
        <FadeIn delay={400} className="mt-12 max-w-3xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-accent/20 to-blue-500/20 border border-accent/20 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
             <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="p-3 bg-accent rounded-full text-white shadow-lg shadow-accent/40 shrink-0">
                   <Zap size={24} fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Anúncio Completo</h3>
                  <p className="text-sm text-gray-300 max-w-xs mx-auto md:mx-0">5 fotos + Título SEO + Descrição Persuasiva</p>
                </div>
             </div>
             <div className="w-full md:w-auto">
                <span className="block text-2xl font-bold text-white text-center md:text-right">R$ 79,90</span>
                <a href="https://wa.me/5519994772654?text=Quero o pacote Anúncio Completo!" className="block mt-2 text-sm font-bold text-accent hover:text-white transition-colors text-center md:text-right">
                   Quero este pacote &rarr;
                </a>
             </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};