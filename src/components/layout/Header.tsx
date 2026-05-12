import { Button } from '../ui/Button';
import { Network, Trophy } from 'lucide-react';

interface HeaderProps {
  score: number;
  totalAnswered: number;
  onFinish: () => void;
  isComplete?: boolean;
}

export function Header({ score, totalAnswered, onFinish, isComplete }: HeaderProps) {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-surface-muted bg-surface-card">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-brand rounded flex items-center justify-center text-surface-bg font-black italic shadow-[0_0_15px_rgba(245,158,11,0.2)]">N</div>
        <h1 className="text-xl font-serif italic tracking-wide text-brand hidden sm:block">Network Analysis Pro</h1>
        <h1 className="text-xl font-serif italic tracking-wide text-brand sm:hidden">NAP</h1>
      </div>

      <div className="flex items-center gap-6 sm:gap-8">
        <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          <span className="text-text-primary border-b border-brand pb-1">Exit Exam Mode</span>
          <span className="opacity-40 select-none">Efficiency Beta</span>
        </div>

        <div className="h-8 w-[1px] bg-surface-muted hidden md:block"></div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[9px] font-mono text-text-secondary uppercase tracking-widest leading-none mb-1">Performance</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-mono font-bold text-brand leading-none">{score}</span>
              <span className="text-[10px] text-text-muted leading-none">/ {totalAnswered}</span>
            </div>
          </div>
          
          {!isComplete && (
            <Button variant="ghost" onClick={onFinish} className="px-3 py-1.5 text-[10px] uppercase tracking-widest border-rose-500/20 text-rose-500/60 hover:bg-rose-500/10 hover:text-rose-400 ml-4">
              Finish
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
