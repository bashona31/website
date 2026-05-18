"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface ParticleBackgroundProps {
  particleCount?: number;
  showGrid?: boolean;
  showOrbs?: boolean;
}

export default function ParticleBackground({
  particleCount = 30,
  showGrid = true,
  showOrbs = true,
}: ParticleBackgroundProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 10 + 8,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.3 + 0.1,
      })),
    [particleCount]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Grid pattern */}
      {showGrid && (
        <div className="absolute inset-0 animated-bg-grid opacity-30" />
      )}

      {/* Floating gradient orbs */}
      {showOrbs && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -80, 60, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
            animate={{
              x: [0, -80, 40, 0],
              y: [0, 60, -100, 0],
              scale: [1, 0.8, 1.1, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
            animate={{
              x: [0, 60, -80, 0],
              y: [0, -40, 80, 0],
              scale: [1, 1.1, 0.9, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-neon-purple"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            opacity: particle.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [particle.opacity, particle.opacity * 2, particle.opacity],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
