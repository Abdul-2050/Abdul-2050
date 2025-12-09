import { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

type ButtonProps = DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export const Button = ({ children, className, variant = 'primary', ...props }: ButtonProps) => {
  const styles = clsx(
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition',
    {
      primary: 'bg-primary text-white hover:bg-slate-900 dark:bg-white dark:text-slate-900',
      secondary: 'bg-accent/10 text-accent hover:bg-accent/20',
      ghost: 'border border-slate-200 text-slate-700 hover:border-slate-400'
    }[variant],
    className
  );

  return (
    <motion.button whileTap={{ scale: 0.97 }} className={styles} {...props}>
      {children}
    </motion.button>
  );
};
