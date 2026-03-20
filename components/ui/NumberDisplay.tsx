'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface NumberDisplayProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
}

export function NumberDisplay({ 
  value, 
  duration = 800, 
  prefix = '', 
  suffix = '', 
  className = '',
  decimals = 2
}: NumberDisplayProps) {
  const [isClient, setIsClient] = useState(false);
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    mass: 1,
    duration: duration,
  });

  useEffect(() => {
    setIsClient(true);
    springValue.set(value);
  }, [value, springValue]);

  const display = useTransform(springValue, (current) => {
    // Format with commas and exact decimals
    const numStr = (Math.round(current * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals);
    const parts = numStr.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${prefix}${parts.join('.')}${suffix}`;
  });

  if (!isClient) {
    return (
        <span className={className}>
          {prefix}{value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}{suffix}
        </span>
    );
  }

  return <motion.span className={className}>{display}</motion.span>;
}
