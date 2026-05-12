import { motion, AnimatePresence } from 'motion/react';
import { Question, UserAnswer } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { Check, X, BookOpen, Quote } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  userAnswer: UserAnswer;
  isRevealed: boolean;
  onSelect: (index: number) => void;
  isExamComplete?: boolean;
}

export function QuestionCard({ 
  question, 
  currentIndex, 
  totalQuestions, 
  userAnswer, 
  isRevealed, 
  onSelect,
  isExamComplete
}: QuestionCardProps) {
  const letters = ['A', 'B', 'C', 'D'];
  const showResult = isRevealed || isExamComplete;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 sm:p-0 flex flex-col h-full"
    >
      <div className="mb-8">
        <span className="px-3 py-1 bg-brand/10 border border-brand/30 text-brand text-[10px] uppercase tracking-widest rounded-full font-mono">
          Question #{currentIndex + 1} • {question.topic}
        </span>
        <h2 className="text-3xl font-serif italic mt-6 text-white leading-tight">
          {question.question}
        </h2>
      </div>

      <div className="space-y-4 mb-10">
        {question.options.map((option, idx) => {
          const isCorrect = idx === question.answerIndex;
          const isSelected = idx === userAnswer;

          let stateClass = 'bg-[#1a1a1c] border-surface-muted hover:border-brand/50';
          let letterClass = 'border-surface-muted text-text-secondary';

          if (showResult) {
            if (isCorrect) {
              stateClass = 'bg-emerald-500/10 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
              letterClass = 'bg-emerald-500 text-surface-bg border-emerald-500 font-bold';
            } else if (isSelected) {
              stateClass = 'bg-rose-500/10 border-rose-500 opacity-80';
              letterClass = 'bg-rose-500 text-white border-rose-500 font-bold';
            } else {
              stateClass = 'bg-[#121214] border-surface-muted opacity-40';
            }
          } else if (isSelected) {
            stateClass = 'bg-brand/10 border-brand shadow-[0_0_15px_rgba(245,158,11,0.1)]';
            letterClass = 'bg-brand text-surface-bg border-brand font-bold';
          }

          return (
            <button
              key={idx}
              disabled={showResult}
              onClick={() => onSelect(idx)}
              className={cn(
                'group p-5 rounded-xl border flex items-center gap-4 cursor-pointer transition-all text-left w-full disabled:cursor-default',
                stateClass
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full border flex items-center justify-center text-sm transition-all group-hover:scale-110",
                letterClass
              )}>
                {showResult && isCorrect ? <Check className="w-4 h-4" /> : 
                 showResult && isSelected ? <X className="w-4 h-4" /> : 
                 letters[idx]}
              </div>
              <p className={cn(
                "text-base leading-snug",
                isSelected || (showResult && isCorrect) ? "text-white" : "text-[#c0c0c5]"
              )}>
                {option}
              </p>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <div className="bg-white/[0.03] border-l-2 border-brand p-6 rounded-r-xl">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brand mb-3 font-bold font-mono">Detailed Analysis</p>
              <p className="text-sm leading-relaxed text-text-secondary italic">
                {question.explanation}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

