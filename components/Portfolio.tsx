import React, { useState } from 'react';
import { FadeIn } from './ui/FadeIn';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const portfolioItems = [
  {
    title: "Mochilas Escolares",
    niche: "Escolar",
    images: [
      "imagens/portfolio-1.jpg",
      "imagens/portfolio-2.jpg",
      "imagens/portfolio-3.jpg"
    ],
    stats: "+30% CTR"
  },
  {
    title: "Suporte Notebook",
    niche: "Tech",
    images: [
      "imagens/portfolio-4.jpg",
      "imagens/portfolio-5.jpg",
      "imagens/portfolio-6.jpg"
    ],
    stats: "Alta Conversão"
  },
  {
    title: "Tênis Esportivo",
    niche: "Calçados",
    images: [
      "imagens/portfolio-7.jpg",
      "imagens/portfolio-8.jpg",
      "imagens/portfolio-9.jpg"
    ],
    stats: "+Engajamento"
  }
];

const PortfolioCard: React.FC<{ item: typeof portfolioItems[0] }> = ({ item }) => {
  const [idx, setIdx] = useState(0);

  const next = () => setIdx((prev) => (prev + 1) % item.images.length);
  const prev = () => setIdx((prev) => (prev - 1 + item.images.length) % item.images.length);

  return (
    <div className="group rounded-3xl bg-card border border-white/5 overflow-hidden hover:border-accent/30 transition-all duration-300">
      <div className="relative aspect-square bg-black/50">
        <img 
          src={item.images[idx]} 
          alt={item.title} 
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        
        {/* Navigation */}
        <div className="absolute inset-0 flex items-center justify-between p-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
          <button onClick={prev} className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm"><ChevronLeft size={20} /></button>
          <button onClick={next} className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm"><ChevronRight size={20} /></button>
        </div>

        {/* Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur rounded-lg text-xs text-white border border-white/10">
          {item.images.length} fotos
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
          <div>
            <h3 className="font-bold text-lg text-white">{item.title}</h3>
            <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">{item.niche}</span>
          </div>
          <div className="flex items-center gap-1 text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
            <Star size={10} fill="currentColor" />
            {item.stats}
          </div>
        </div>
        <p className="text-sm text-gray-400 mt-2">Criação estratégica destacando benefícios e qualidade visual.</p>
      </div>
    </div>
  )
}

export const Portfolio: React.FC = () => {
  return (
    <section id="resultados" className="py-16 md:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 relative z-10">
        <FadeIn className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Portfólio & <span className="text-accent">Resultados</span></h2>
          <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
            Veja como transformei produtos comuns em anúncios de alto desempenho.
            Arraste ou clique nas imagens para ver as variações.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioItems.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 150}>
              <PortfolioCard item={item} />
            </FadeIn>
          ))}
        </div>

        {/* Social Proof Stats */}
        <FadeIn delay={400} className="mt-12 md:mt-20 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-card to-transparent border border-white/5">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Resultados Reais</h3>
              <p className="text-sm md:text-base text-gray-400 mb-6">Meus clientes relatam aumento significativo no CTR e vendas após a otimização visual.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                 <div className="px-4 py-3 bg-white/5 rounded-lg border border-white/10 flex flex-col items-center md:items-start">
                    <div className="text-2xl font-bold text-green-400">+200%</div>
                    <div className="text-xs text-gray-500">Cliques</div>
                 </div>
                 <div className="px-4 py-3 bg-white/5 rounded-lg border border-white/10 flex flex-col items-center md:items-start">
                    <div className="text-2xl font-bold text-accent">+50%</div>
                    <div className="text-xs text-gray-500">Conversão</div>
                 </div>
              </div>
            </div>
            <div className="bg-black/30 p-6 rounded-xl border border-white/5">
               <p className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-widest text-center md:text-left">Plataformas</p>
               <div className="flex flex-wrap gap-2 md:gap-3 justify-center md:justify-start">
                  {['Mercado Livre', 'Shopee', 'Amazon', 'Magalu', 'Shein', 'TikTok Shop'].map(p => (
                    <span key={p} className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-full text-xs text-white border border-white/10 cursor-default transition-colors">
                      {p}
                    </span>
                  ))}
               </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};