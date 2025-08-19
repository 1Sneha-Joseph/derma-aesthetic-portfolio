
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string; 
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  leftIcon,
  rightIcon,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-brand-dark-bg transition-all duration-300 ease-in-out transform hover:scale-[1.03]";
  
  const variantStyles = {
    primary: "bg-brand-teal-medium text-white hover:bg-brand-teal-dark focus:ring-brand-teal-medium dark:bg-brand-teal-DEFAULT dark:hover:bg-brand-teal-medium dark:focus:ring-brand-teal-light shadow-md hover:shadow-lg",
    secondary: "bg-brand-teal-extralight text-brand-teal-dark hover:bg-brand-teal-light focus:ring-brand-teal-light dark:bg-brand-dark-bg-light dark:text-brand-dark-text-primary dark:hover:bg-brand-dark-border dark:focus:ring-brand-teal-medium shadow-sm hover:shadow-md",
    outline: "bg-transparent text-brand-teal-medium border-2 border-brand-teal-medium hover:bg-brand-teal-medium hover:text-white focus:ring-brand-teal-medium dark:text-brand-teal-light dark:border-brand-teal-light dark:hover:bg-brand-teal-light dark:hover:text-brand-dark-bg dark:focus:ring-brand-teal-DEFAULT",
    ghost: "bg-transparent text-brand-teal-medium hover:bg-brand-teal-extralight focus:ring-brand-teal-medium dark:text-brand-teal-light dark:hover:bg-brand-dark-bg-light dark:focus:ring-brand-teal-DEFAULT",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3 text-lg",
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...(props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="ml-2">{rightIcon}</span>}
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};

export default Button;