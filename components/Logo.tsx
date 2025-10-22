
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-10 w-auto text-slate-100' }) => {
  return (
    <div className="flex items-center space-x-2">
      <svg
        className={className}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="LUCIE STUDIO Logo"
      >
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="3" />
        <path
          d="M38 30 L38 65 C38 70, 42 70, 45 70 L60 70"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 50 L60 50"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path 
        d="M50,5 a 20,20 0 0,1 0,90 a 20,20 0 0,1 0,-90"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
        />
      </svg>
      <span className="font-serif-display text-xl tracking-wider">LUCIE</span>
    </div>
  );
};

export default Logo;
