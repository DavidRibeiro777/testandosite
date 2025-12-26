import React, { useState, useEffect } from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowRight, MessageCircle } from 'lucide-react';

const images = [
 import hero1 from '../assets/hero/hero-1.png';
import hero2 from '../assets/hero/hero-2.jpg';
import hero3 from '../assets/hero/hero-3.png';
import hero4 from '../assets/hero/hero-4.png';

const images = [hero1, hero2, hero3, hero4];

];

export const Hero: React.FC = () => {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden flex items-center">
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent/20 rounded-full blur-[80px] md:blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[100px] animate-blob animation-delay-2000"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-light">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Destaque-se no Marketplace
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
                DESIGNER <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                  DE FOTOS
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Transformo seus produtos em <strong className="text-white">imagens que vendem</strong>. 
                Edições estratégicas com SEO visual para Shopee, Mercado Livre e Amazon.
              </p>
            </FadeIn>

            <FadeIn delay={300} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
               <a href="#investimento" className="group flex items-center justify-center gap-2 rounded-xl bg-white text-black px-8 py-4 font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] w-full sm:w-auto">
                Ver Planos
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
               </a>
               <a href="https://wa.me/5519994772654" className="flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-8 py-4 font-bold transition-all hover:bg-white/10 hover:border-white/20 w-full sm:w-auto">
                <MessageCircle size={18} />
                WhatsApp
               </a>
            </FadeIn>

            <FadeIn delay={400} className="grid grid-cols-3 gap-3 md:gap-6 pt-6 border-t border-white/5">
              {[
                { label: 'Fotos Editadas', val: '+200' },
                { label: 'Clientes', val: '+100' },
                { label: 'Conversão', val: '+50%' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-xl md:text-2xl font-bold text-white">{stat.val}</div>
                  <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </FadeIn>
          </div>

          {/* Visual/Carousel */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <FadeIn direction='left' delay={500}>
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-accent/20 bg-card max-w-md mx-auto lg:max-w-none">
                 {images.map((img, idx) => (
                   <img 
                    key={idx}
                    src={img} 
                    alt="Portfolio Preview"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out ${
                      idx === currentImg ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                    }`}
                   />
                 ))}
                 
                 {/* Floating Badge */}
                 <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 backdrop-blur-md bg-black/60 p-3 md:p-4 rounded-xl border border-white/10">
                    <p className="text-xs md:text-sm font-medium text-white">Fotos criadas por mim</p>
                    <div className="flex gap-2 mt-2">
                       {images.map((_, idx) => (
                         <div 
                          key={idx} 
                          className={`h-1 flex-1 rounded-full transition-all ${idx === currentImg ? 'bg-accent' : 'bg-white/20'}`} 
                         />
                       ))}
                    </div>
                 </div>
              </div>
            </FadeIn>
            
            {/* Decorative Elements */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tr from-accent to-blue-500 rounded-full opacity-20 blur-2xl hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};