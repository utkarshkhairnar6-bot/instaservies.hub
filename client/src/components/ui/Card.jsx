import React from 'react';

export function Card({ children, className = '', ...props }) {
  return (
    <div className={`rounded-xl border border-primary/10 bg-white shadow-sm overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`px-6 py-4 border-b border-primary/5 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`flex items-center px-6 py-4 bg-secondary/30 border-t border-primary/5 ${className}`}>{children}</div>;
}
