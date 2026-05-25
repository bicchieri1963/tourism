"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

export function HeroParticles() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 48 }, (_, i) => {
      const seed = (i * 17 + 31) % 100;
      return {
        id: i,
        x: (seed * 1.7) % 100,
        y: (seed * 2.3) % 100,
        size: (seed % 3) + 1,
        duration: (seed % 12) + 8,
        delay: (seed % 5),
      };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-teal-bright/60"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0.15, 0.7, 0.15],
            y: [0, -30, 0],
            x: [0, p.id % 2 === 0 ? 12 : -12, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-teal-glow/10 via-transparent to-transparent" />
      <motion.div
        className="absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-teal-glow/20 blur-[100px]"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -right-10 bottom-1/4 h-48 w-48 rounded-full bg-amber-warm/15 blur-[80px]"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
      />
    </div>
  );
}
