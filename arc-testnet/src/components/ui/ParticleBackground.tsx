"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface ParticleBackgroundProps {
  particleCount?: number;
  showGrid?: boolean;
  showOrbs?: boolean;
  showMesh?: boolean;
}

export default function ParticleBackground({
  particleCount = 40,
  showGrid = true,
  showOrbs = true,
  showMesh = true,
}: ParticleBackgroundProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * 8,
        opacity: Math.random() * 0.4 + 0.1,
        color: i % 3 === 0 ? "#a855f7" : i % 3 === 1 ? "#3b82f6" : "#06b6d4",
      })),
    [particleCount]
  );

  // Connection lines between nearby particles
  const connections = useMemo(() => {
    const conns: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 20) {
          conns.push({
            x1: particles[i].x,
            y1: particles[i].y,
            x2: particles[j].x,
            y2: particles[j].y,
            opacity: (1 - dist / 20) * 0.15,
          });
        }
      }
    }
    return conns.slice(0, 30); // Limit for performance
  }, [particles]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Mesh gradient background */}
      {showMesh && (
        <div className="absolute inset-0">
          {/* Top-center purple glow */}
          <div
            className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] rounded-full"
            style={{
              background: "radial-gradient(ellipse, rgba(168, 85, 247, 0.06) 0%, transparent 60%)",
            }}
          />
          {/* Bottom-right blue glow */}
          <div
            className="absolute -bottom-[10%] -right-[10%] w-[800px] h-[800px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.04) 0%, transparent 60%)",
            }}
          />
          {/* Left cyan accent */}
          <div
            className="absolute top-[40%] -left-[5%] w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(6, 182, 212, 0.03) 0%, transparent 60%)",
            }}
          />
        </div>
      )}

      {/* Animated grid pattern */}
      {showGrid && (
        <div className="absolute inset-0 animated-bg-grid" />
      )}

      {/* Premium floating gradient orbs */}
      {showOrbs && (
        <>
          <motion.div
            className="absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle at center, rgba(168, 85, 247, 0.07) 0%, rgba(168, 85, 247, 0.02) 30%, transparent 60%)",
              filter: "blur(60px)",
            }}
            animate={{
              x: [0, 80, -40, 60, 0],
              y: [0, -60, 40, -30, 0],
              scale: [1, 1.15, 0.95, 1.1, 1],
              opacity: [0.6, 0.8, 0.5, 0.7, 0.6],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[20%] right-[15%] w-[450px] h-[450px] rounded-full"
            style={{
              background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.06) 0%, rgba(59, 130, 246, 0.015) 30%, transparent 60%)",
              filter: "blur(50px)",
            }}
            animate={{
              x: [0, -60, 30, -50, 0],
              y: [0, 50, -70, 30, 0],
              scale: [1, 0.9, 1.1, 0.95, 1],
              opacity: [0.5, 0.7, 0.4, 0.6, 0.5],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-[50%] left-[50%] w-[350px] h-[350px] rounded-full"
            style={{
              background: "radial-gradient(circle at center, rgba(6, 182, 212, 0.04) 0%, transparent 50%)",
              filter: "blur(40px)",
            }}
            animate={{
              x: [0, 50, -60, 40, 0],
              y: [0, -40, 60, -50, 0],
              scale: [1, 1.1, 0.85, 1.05, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Small accent orb - pink */}
          <motion.div
            className="absolute top-[30%] right-[30%] w-[200px] h-[200px] rounded-full"
            style={{
              background: "radial-gradient(circle at center, rgba(236, 72, 153, 0.04) 0%, transparent 50%)",
              filter: "blur(30px)",
            }}
            animate={{
              x: [0, -30, 40, -20, 0],
              y: [0, 30, -40, 20, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Connection lines SVG */}
      <svg className="absolute inset-0 w-full h-full">
        {connections.map((conn, i) => (
          <motion.line
            key={i}
            x1={`${conn.x1}%`}
            y1={`${conn.y1}%`}
            x2={`${conn.x2}%`}
            y2={`${conn.y2}%`}
            stroke="url(#connectionGradient)"
            strokeWidth="0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, conn.opacity, 0] }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        ))}
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}40`,
          }}
          animate={{
            y: [0, -25, 5, -15, 0],
            x: [0, 10, -5, 8, 0],
            opacity: [particle.opacity, particle.opacity * 1.8, particle.opacity * 0.5, particle.opacity * 1.5, particle.opacity],
            scale: [1, 1.3, 0.8, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      {/* Shooting stars / streaks */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`streak-${i}`}
          className="absolute h-px"
          style={{
            width: "80px",
            background: "linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.4), transparent)",
            top: `${20 + i * 30}%`,
            left: "-100px",
          }}
          animate={{
            x: [0, typeof window !== "undefined" ? window.innerWidth + 200 : 2000],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 5 + 3,
            repeatDelay: 8 + i * 3,
          }}
        />
      ))}

      {/* Bottom fade for content readability */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030108] to-transparent" />
    </div>
  );
}
