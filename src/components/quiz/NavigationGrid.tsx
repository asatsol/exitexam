import { cn } from '@/src/lib/utils';
import { UserAnswer, Question } from '@/src/types';

interface NavigationGridProps {
  questions: Question[];
  current: number;
  answers: UserAnswer[];
  onNavigate: (index: number) => void;
}

export function NavigationGrid({ questions, current, answers, onNavigate }: NavigationGridProps) {
  return (
    <div className="bg-surface-card rounded-2xl p-6 border border-surface-muted shadow-xl">
      <h3 className="text-[10px] font-mono text-text-secondary uppercase tracking-[0.2em] mb-4">
        Question Navigator
      </h3>
      
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const ans = answers[idx];
          const isCurrent = idx === current;
          const isAnswered = ans !== null && ans !== 'skipped';
          const isCorrect = isAnswered && ans === q.answerIndex;
          const isSkipped = ans === 'skipped';

          return (
            <button
              key={idx}
              onClick={() => onNavigate(idx)}
              className={cn(
                "h-9 rounded-md text-[11px] font-mono transition-all duration-200 border flex items-center justify-center relative",
                isCurrent ? "border-brand bg-brand/20 text-white ring-2 ring-brand shadow-[0_0_10px_rgba(245,158,11,0.2)]" : 
                isSkipped ? "border-amber-500/30 text-amber-500/60 bg-amber-500/5 hover:text-amber-400" :
                isAnswered ? 
                  (isCorrect ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20" : "border-rose-500/50 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20") :
                "border-surface-muted text-text-muted hover:border-slate-600 hover:text-text-secondary hover:bg-white/[0.02]"
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-surface-muted space-y-4">
        <div className="p-4 bg-[#1a1a1c] border border-surface-muted rounded-lg">
          <p className="text-[10px] uppercase tracking-[0.1em] text-text-secondary mb-1">Active Resource</p>
          <p className="text-sm font-medium text-text-primary italic">Network Analysis Module v4.2</p>
        </div>
        
        <div className="flex flex-wrap gap-4 px-1">
          <LegendItem color="bg-emerald-500" label="Solved" />
          <LegendItem color="bg-rose-500" label="Error" />
          <LegendItem color="bg-amber-500/40" label="Flag" />
        </div>
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-1.5 h-1.5 rounded-full", color)} />
      <span className="text-[9px] font-mono text-text-muted uppercase tracking-widest">{label}</span>
    </div>
  );
}
