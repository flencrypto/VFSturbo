import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-sky-950/40 backdrop-blur-sm border border-sky-900/30 rounded-2xl p-5 ${
        hover ? 'hover:border-sky-600/40 hover:bg-sky-900/30 transition-all duration-200 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
