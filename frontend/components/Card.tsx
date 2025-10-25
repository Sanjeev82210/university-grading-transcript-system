import React from 'react';

// FIX: Extend React.HTMLAttributes<HTMLDivElement> to allow passing standard div props like onClick, which fixes the error in ProfileModal.tsx.
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className, ...rest }) => {
  return (
    <div
      {...rest}
      className={`bg-white rounded-xl border border-slate-200/80 shadow-lg shadow-slate-200/20 overflow-hidden dark:bg-slate-800/50 dark:border-slate-700/80 dark:shadow-slate-950/20 ${className || ''}`.trim()}
    >
      {children}
    </div>
  );
};

export default Card;
