"use client";

import { motion } from "framer-motion";

interface Step {
  label: string;
  status: "completed" | "active" | "pending";
}

interface TransactionProgressProps {
  steps?: Step[];
  isVisible: boolean;
}

const defaultSteps: Step[] = [
  { label: "Initiating", status: "completed" },
  { label: "Confirming", status: "completed" },
  { label: "Bridging", status: "active" },
  { label: "Finalizing", status: "pending" },
];

export default function TransactionProgress({ steps = defaultSteps, isVisible }: TransactionProgressProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="mt-6 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl"
    >
      <div className="flex items-center gap-2 mb-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-4 h-4"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" className="w-4 h-4">
            <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round"/>
          </svg>
        </motion.div>
        <span className="text-sm font-medium text-white">Transaction in Progress</span>
      </div>

      <div className="flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center flex-1">
            {/* Step circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                  step.status === "completed"
                    ? "bg-neon-green/20 border-neon-green text-neon-green"
                    : step.status === "active"
                    ? "bg-neon-purple/20 border-neon-purple text-neon-purple animate-pulse"
                    : "bg-white/[0.03] border-white/[0.1] text-white/30"
                }`}
              >
                {step.status === "completed" ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : step.status === "active" ? (
                  <motion.div
                    className="w-2 h-2 rounded-full bg-neon-purple"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                ) : (
                  <span className="text-xs">{i + 1}</span>
                )}
              </div>
              <span className={`mt-2 text-[10px] font-medium ${
                step.status === "active" ? "text-neon-purple" : step.status === "completed" ? "text-neon-green" : "text-white/30"
              }`}>
                {step.label}
              </span>
            </div>
            
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 rounded-full overflow-hidden bg-white/[0.06]">
                <motion.div
                  className={`h-full rounded-full ${
                    step.status === "completed" ? "bg-neon-green" : "bg-transparent"
                  }`}
                  initial={{ width: "0%" }}
                  animate={{ width: step.status === "completed" ? "100%" : "0%" }}
                  transition={{ duration: 0.5, delay: i * 0.3 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
