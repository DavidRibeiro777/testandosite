import React from 'react';
import { useInView } from '../../hooks/useInView';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = ''
}) => {
  const [ref, isInView] = useInView(0.1);

  const getTransform = () => {
    if (!isInView) {
      switch (direction) {
        case 'up': return 'translate-y-8';
        case 'left': return '-translate-x-8';
        case 'right': return 'translate-x-8';
        default: return '';
      }
    }
    return 'translate-0';
  };

  const opacity = isInView ? 'opacity-100' : 'opacity-0';
  const transform = getTransform();
  
  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ease-out ${opacity} ${transform} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};