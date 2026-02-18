'use client';

import { TechItem } from '@/data/tech-stack';

interface TechIconProps {
  tech: TechItem;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function TechIcon({ tech, size = 'md', showLabel = false }: TechIconProps) {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  };

  const containerClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const isDevicon = tech.icon.startsWith('devicon-');

  return (
    <div className="flex flex-col items-center gap-1">
      <div 
        className={`${containerClasses[size]} rounded-xl flex items-center justify-center transition-transform hover:scale-110`}
        style={{ backgroundColor: `${tech.color}20` }}
      >
        {isDevicon ? (
          <i 
            className={`${tech.icon} ${sizeClasses[size]} colored`}
            style={{ color: tech.color }}
          />
        ) : (
          <span className={sizeClasses[size]}>{tech.icon}</span>
        )}
      </div>
      {showLabel && (
        <span className="text-xs text-center opacity-80 max-w-[60px] truncate">
          {tech.name}
        </span>
      )}
    </div>
  );
}
