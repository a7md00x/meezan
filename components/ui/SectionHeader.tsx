'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  arabicTitle: string;
  icon?: React.ReactNode;
  sectionNumber: number;
  totalSections: number;
  description: string;
  tip?: string;
  completed?: boolean;
}

export function SectionHeader({
  title,
  arabicTitle,
  icon,
  sectionNumber,
  totalSections,
  description,
  tip,
  completed
}: SectionHeaderProps) {
  return (
    <div className="w-full mb-8 relative">
        <div className="flex items-center justify-between mb-4">
            <div className="h-px bg-emerald-700/50 flex-1 mr-4"></div>
            <div className="flex items-center gap-3 text-gold-500 text-sm font-semibold tracking-wider uppercase bg-bg px-4 py-1 rounded-full border border-emerald-800 shadow-sm relative z-10">
                {icon && <span className="text-gold-400">{icon}</span>}
                <span className="hidden sm:inline-block">{title}</span>
                <span className="font-arabic font-medium opacity-80 ml-2">{arabicTitle}</span>
                <span className="text-emerald-500 ml-4 font-mono">{sectionNumber} <span className="opacity-50 mx-1">/</span> {totalSections}</span>
            </div>
            <div className="h-px bg-emerald-700/50 flex-1 ml-4"></div>
        </div>
        
        <div className="max-w-3xl mx-auto text-center space-y-4 px-4">
            <p className="text-text-muted leading-relaxed">
                {description}
            </p>
            
            {tip && (
                <div className="inline-flex items-start text-left bg-emerald-900/30 text-emerald-100/80 rounded-lg p-3 text-sm">
                    <span className="mr-2 text-gold-500 flex-shrink-0">💡</span>
                    <p>{tip}</p>
                </div>
            )}
            
            {completed && (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="absolute right-0 top-0 mt-2 mr-4 text-emerald-400 flex items-center text-sm font-medium"
                >
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    Section Added
                </motion.div>
            )}
        </div>
    </div>
  );
}
