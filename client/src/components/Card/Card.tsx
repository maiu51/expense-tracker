import type { HTMLAttributes } from 'react';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated';
}

/**
 * Card component with glassmorphism styling
 */
export function Card({
  children,
  variant = 'default',
  className = '',
  ...props
}: CardProps) {
  const classNames = [styles.card, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
}

