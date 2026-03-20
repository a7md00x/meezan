'use client';

import * as React from 'react';
import { HelpCircle, AlertCircle, Info, RefreshCw, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import Link from 'next/link';
import { Control, Controller } from 'react-hook-form';
import { cn } from '@/lib/utils';

interface CalculatorFieldProps {
  id: string;
  name: string;
  label: string;              
  labelAr?: string;           
  type: 'currency' | 'number' | 'percent' | 'select' | 'text';
  placeholder?: string;       
  prefix?: string;            
  suffix?: string;            
  tooltip: string;            
  tooltipExtended?: string;   
  warning?: string;           
  commonMistake?: string;     
  required?: boolean;
  min?: number;
  max?: number;
  options?: { value: string | number, label: string }[];
  learnMoreHref?: string;     
  autoFill?: boolean;         
  autoFillLabel?: string;     
  dependsOn?: string[];       
  schoolDependent?: boolean;
  
  // react-hook-form bindings
  control: Control<any>;
  error?: string;
}

export function CalculatorField({
  id,
  name,
  label,
  labelAr,
  type,
  placeholder,
  prefix,
  suffix,
  tooltip,
  tooltipExtended,
  warning,
  commonMistake,
  required,
  min,
  max,
  options,
  learnMoreHref,
  autoFill,
  autoFillLabel,
  control,
  error
}: CalculatorFieldProps) {
  const [isTooltipOpen, setIsTooltipOpen] = React.useState(false);
  const [isExtendedOpen, setIsExtendedOpen] = React.useState(false);
  const [isTouched, setIsTouched] = React.useState(false);

  // Auto-filled field overrides and display states
  const isAutoFilledState = autoFill && !isTouched;

  return (
    <div className="space-y-3 w-full group">
        {/* Label Row */}
        <div className="flex justify-between items-end gap-2 px-1">
           <div className="flex flex-col gap-1">
              <label htmlFor={id} className="text-sm font-semibold text-text uppercase tracking-wider flex items-center gap-1.5">
                 {label}
                 {required && <span className="text-error" aria-hidden="true">*</span>}
              </label>
              {labelAr && (
                  <span className="text-xs font-arabic text-text-muted/80">{labelAr}</span>
              )}
           </div>

           <button 
              type="button"
              onClick={() => setIsTooltipOpen(!isTooltipOpen)}
              className={`p-2 rounded-full transition-all duration-200 ${isTooltipOpen ? 'bg-gold-500 text-bg shadow-md' : 'text-text-muted hover:text-gold-400 hover:bg-emerald-800/60'}`}
              aria-label={`More information about ${label}`}
              aria-expanded={isTooltipOpen}
           >
              <HelpCircle className="w-4.5 h-4.5" />
           </button>
        </div>

        {/* Input Wrapper */}
        <div className="relative">
            <Controller
              name={name}
              control={control}
              render={({ field }) => {
                const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                  setIsTouched(true);
                  if (type === 'number' || type === 'currency' || type === 'percent') {
                    const val = parseFloat(e.target.value);
                    field.onChange(isNaN(val) ? 0 : val);
                  } else {
                    field.onChange(e.target.value);
                  }
                };

                if (type === 'select' && options) {
                  return (
                    <Select
                      {...field}
                      id={id}
                      className={cn(prefix && 'pl-11', suffix && 'pr-11')}
                      onChange={handleChange}
                      error={!!error}
                    >
                      {options.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </Select>
                  );
                }

                return (
                  <div className="relative group/input">
                    {prefix && (
                      <div className="absolute left-4 inset-y-0 flex items-center text-text-muted font-medium z-10 pointer-events-none select-none">
                        {prefix}
                      </div>
                    )}
                    
                    <Input
                      {...field}
                      id={id}
                      type={type === 'text' ? 'text' : 'number'}
                      step="any"
                      min={min}
                      max={max}
                      placeholder={placeholder}
                      className={cn(
                        "font-mono",
                        prefix && "pl-11",
                        suffix && "pr-14",
                        isAutoFilledState && "border-emerald-500/50 bg-emerald-950/20"
                      )}
                      onChange={handleChange}
                      onFocus={(e) => {
                        if (type !== 'text') e.target.select();
                      }}
                      error={!!error}
                    />

                    {suffix && (
                      <div className="absolute right-4 inset-y-0 flex items-center text-text-muted font-medium z-10 pointer-events-none select-none">
                        {suffix}
                      </div>
                    )}

                    {isAutoFilledState && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <RefreshCw className="w-4 h-4 text-emerald-500 animate-spin-slow" />
                      </div>
                    )}
                  </div>
                );
              }}
            />
        </div>

        {/* Validation Error (Real-time if touched) */}
        <AnimatePresence>
            {error && (
                <motion.p 
                    initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                    className="text-error text-sm flex items-center mt-1 font-medium"
                >
                    <AlertCircle className="w-4 h-4 mr-1.5" />
                    {error}
                </motion.p>
            )}
        </AnimatePresence>

        {/* Auto Fill Indicator underneath */}
        {isAutoFilledState && autoFillLabel && (
            <div className="flex items-center text-xs text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse" />
                {autoFillLabel} · Tap to override
            </div>
        )}
        
        {/* Manual Override Indicator */}
        {autoFill && isTouched && autoFillLabel && (
            <div className="flex items-center text-xs text-gold-500 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mr-2" />
                Manual entry (overriding live {autoFillLabel})
            </div>
        )}

        {/* Educational Tooltips (Progressive Disclosure) */}
        <AnimatePresence>
            {isTooltipOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={{ duration: 0.2 }}
                    className="bg-emerald-900/60 border border-emerald-700/50 rounded-lg p-4 mt-2 shadow-inner"
                >
                    <p className="text-sm leading-relaxed text-emerald-50">
                        {tooltip}
                    </p>
                    
                    {tooltipExtended && !isExtendedOpen && (
                        <button 
                            type="button"
                            onClick={() => setIsExtendedOpen(true)}
                            className="mt-3 text-sm text-gold-400 font-medium hover:text-gold-300 transition-colors flex items-center"
                        >
                            Show scholarly context <ChevronRight className="w-4 h-4 ml-0.5" />
                        </button>
                    )}
                    
                    {tooltipExtended && isExtendedOpen && (
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="mt-4 pt-3 border-t border-emerald-700/50 text-sm leading-relaxed text-emerald-100/80"
                        >
                            {tooltipExtended}
                        </motion.div>
                    )}

                    {learnMoreHref && (
                        <div className="mt-4 pt-3 border-t border-emerald-700/50">
                            <Link href={learnMoreHref} className="text-sm font-medium text-gold-500 hover:text-gold-400 flex items-center inline-flex">
                                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
                            </Link>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>

        {/* Warning messages (Permanent) */}
        {warning && (
            <div className="flex items-start bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mt-2 text-sm text-amber-200/90 leading-relaxed">
                <AlertCircle className="w-4 h-4 mr-2 text-amber-500 flex-shrink-0 mt-0.5" />
                <p>{warning}</p>
            </div>
        )}

        {/* Common Mistake messages (Permanent yellow callouts) */}
        {commonMistake && (
            <div className="flex items-start bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mt-2 text-sm text-yellow-100/90 leading-relaxed">
                <Info className="w-4 h-4 mr-2 text-yellow-500 flex-shrink-0 mt-0.5" />
                <p><span className="font-bold text-yellow-400">Common Mistake:</span> {commonMistake}</p>
            </div>
        )}
    </div>
  );
}
