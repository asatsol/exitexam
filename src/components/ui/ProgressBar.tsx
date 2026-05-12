import { motion } from 'motion/react';

interface ProgressBarProps {
  progress: number; // 0 to 100
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full h-1.5 bg-surface-muted/50 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-linear-to-r from-brand to-accent shadow-[0_0_10px_rgba(0,212,255,0.3)]"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
  );
}
