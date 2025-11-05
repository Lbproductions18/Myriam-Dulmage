import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
  className?: string;
};

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonProps) => {
  const baseStyles = 'font-sans font-bold tracking-wider uppercase rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4';

  const sizeStyles = {
    md: 'py-3 px-8 text-sm',
    lg: 'py-4 px-12 text-base',
  };

  const variantStyles = {
    primary: 'bg-camel text-aubergine hover:bg-camel/90 focus:ring-camel/50',
    secondary: 'bg-cream text-aubergine hover:bg-cream/90 focus:ring-cream/50',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
