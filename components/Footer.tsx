import React from 'react';
import { Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-black py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-6">
          
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold text-white mb-2">David <span className="text-accent">Ribeiro</span></h4>
            <p className="text-sm text-gray-500 max-w-xs mx-auto md:mx-0">
              Especialista em edição estratégica para marketplaces com foco em conversão.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors p-2 md:p-0"><Instagram size={20} /></a>
            <a href="mailto:davidribeiro@email.com" className="text-gray-500 hover:text-white transition-colors p-2 md:p-0"><Mail size={20} /></a>
          </div>

          <div className="text-xs text-gray-600 text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} David Ribeiro.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};