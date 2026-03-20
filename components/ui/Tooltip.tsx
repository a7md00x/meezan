'use client';

import * as React from 'react';
import { Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InfoTooltipProps {
  content: string;
}

export function InfoTooltip({ content }: InfoTooltipProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div 
      className="relative inline-flex items-center ml-2"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      <button 
        type="button"
        className="text-emerald-500 hover:text-gold-400 focus:outline-none transition-colors"
        aria-label="More information"
      >
        <Info className="w-4 h-4" />
      </button>
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-64 p-3 mt-2 text-sm text-emerald-100 bg-emerald-950 border border-emerald-700/50 rounded-lg shadow-xl shadow-black/50 backdrop-blur-md"
            style={{ 
                top: '100%', 
                left: '50%', 
                transform: 'translateX(-50%)' 
            }}
          >
            {/* Tooltip Triangle */}
            <div 
                className="absolute w-3 h-3 bg-emerald-950 border-l border-t border-emerald-700/50 transform rotate-45"
                style={{ top: '-6px', left: 'calc(50% - 6px)' }}
            />
            <span className="relative z-10 block font-body leading-relaxed">{content}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
