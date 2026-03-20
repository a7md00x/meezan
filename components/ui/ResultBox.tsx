'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { Card } from './Card';
import { NumberDisplay } from './NumberDisplay';

interface ResultBoxProps {
  title: ReactNode;
  amount: number;
  currencyPrefix?: string;
  isPositive?: boolean; 
  statusText?: string;
  children?: ReactNode; // For breakdown table or extra details
}

export function ResultBox({ 
  title, 
  amount, 
  currencyPrefix = '$',
  isPositive = true,
  statusText,
  children
}: ResultBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="w-full"
    >
      <Card className="overflow-hidden border-2 border-emerald-700 bg-emerald-800 shadow-xl relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-500 to-gold-300 opacity-50" />
        <div className="p-8 pb-6">
            <div className="flex items-center gap-3 mb-2">
                {/* Status Dot */}
                <div className="relative flex h-3 w-3">
                  {isPositive && (
                    <motion.span 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"
                    />
                  )}
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${isPositive ? 'bg-gold-500' : 'bg-emerald-600'}`}></span>
                </div>
                <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider">{title}</h3>
            </div>
            
            <div className="flex flex-col mb-6">
              <NumberDisplay 
                 value={amount} 
                 prefix={currencyPrefix} 
                 className="text-4xl md:text-5xl font-display font-bold text-gold-400" 
              />
              {statusText && (
                <p className="mt-2 text-sm text-text-muted">{statusText}</p>
              )}
            </div>

            {children && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="mt-6 pt-6 border-t border-emerald-700"
              >
                  {children}
              </motion.div>
            )}
        </div>
      </Card>
    </motion.div>
  );
}
