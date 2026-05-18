"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import GlassCard from "./GlassCard";

interface StatCardProps {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
  icon: React.ReactNode;
  delay?: number;
  trend?: string;
  trendUp?: boolean;
}

function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: string; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        const formatted = current >= 1000 
          ? `${(current / 1000).toFixed(1)}K`
          : current >= 1000000
          ? `${(current / 1000000).toFixed(1)}M`
          : Math.round(current).toString();
        setDisplayValue(formatted);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}

export default function StatCard({ label, value, prefix, suffix, icon, delay = 0, trend, trendUp }: StatCardProps) {
  return (
    <GlassCard
      hover
      glow
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-white/50 mb-2 font-medium">{label}</p>
          <p className="text-3xl font-bold neon-text">
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
          </p>
          {trend && (
            <p className={`text-xs mt-2 flex items-center gap-1 ${trendUp ? "text-neon-green" : "text-red-400"}`}>
              {trendUp ? "↑" : "↓"} {trend}
            </p>
          )}
        </div>
        <div className="p-3 rounded-2xl bg-neon-purple/10 border border-neon-purple/20">
          {icon}
        </div>
      </div>
    </GlassCard>
  );
}
