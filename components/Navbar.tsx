import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Instagram, Mail } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detect scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Segmentos', href: '#segmentos' },
    { name: 'Nichos', href: '#nichos' },
    { name: 'Resultados', href: '#resultados' },
    { name: 'Investimento', href: '#investimento' },
  ];

  return (
    <>
      <header 
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen ? 'py-2' : 'py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div 
            className={`flex items-center justify-between rounded-2xl px-6 py-3 backdrop-blur-md transition-all duration-300 ${
              isScrolled || mobileMenuOpen ? 'bg-black/80 ring-1 ring-white/10 shadow-lg' : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <a 
              href="#home" 
              className="text-xl font-extrabold tracking-tight text-white relative z-50 transition-transform active:scale-95"
              onClick={() => setMobileMenuOpen(false)}
            >
              David <span className="text-accent">Ribeiro</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors hover:scale-105"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button (Desktop) */}
            <div className="hidden md:block">
              <a 
                href="https://wa.me/5519994772654?text=Ol%C3%A1%20David!%20Vim%20pelo%20site%20e%20quero%20um%20or%C3%A7amento." 
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-light px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:scale-105 hover:shadow-accent/40 active:scale-95"
              >
                <MessageCircle size={16} />
                Orçamento
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white relative z-50 p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          mobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-10'
        }`}
      >
        {/* Background Decorative Blobs */}
        <div className="absolute top-[-20%] right-[-20%] w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] left-[-20%] w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <nav className="flex flex-col items-center gap-8 w-full px-6 relative z-10">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 hover:to-accent transition-all duration-300 transform hover:scale-110"
              style={{ transitionDelay: `${mobileMenuOpen ? idx * 100 : 0}ms` }}
            >
              {link.name}
            </a>
          ))}
          
          <div className="w-16 h-1 bg-white/10 rounded-full my-4"></div>

          <a 
            href="https://wa.me/5519994772654"
            className="w-full max-w-xs flex items-center justify-center gap-3 rounded-2xl bg-accent px-6 py-4 text-lg font-bold text-white shadow-xl shadow-accent/20 active:scale-95 transition-transform hover:bg-accent-light"
          >
            <MessageCircle size={24} />
            Solicitar Orçamento
          </a>

          <div className="flex gap-6 mt-8">
            <a href="#" className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
              <Instagram size={24} />
            </a>
            <a href="mailto:davidribeiro@email.com" className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
              <Mail size={24} />
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};