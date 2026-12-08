'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useIsMounted, useReducedMotion } from '@/hooks/useReducedMotion';

export interface MagneticProps {
  children: ReactNode;
  strength?: number;
  disabled?: boolean;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.2,
  disabled = false,
  className = '',
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  const canMagnetize =
    mounted &&
    !disabled &&
    !reducedMotion &&
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canMagnetize || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`ne-magnetic${className ? ` ${className}` : ''}`}
      style={canMagnetize ? { x: springX, y: springY } : undefined}
      onPointerMove={canMagnetize ? handleMove : undefined}
      onPointerLeave={canMagnetize ? handleLeave : undefined}
    >
      {children}
    </motion.div>
  );
}
