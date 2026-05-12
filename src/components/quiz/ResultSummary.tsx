import { motion } from 'motion/react';
import { Question, UserAnswer } from '@/src/types';
import { Button } from '../ui/Button';
import { Trophy, RotateCcw, Search, ExternalLink, Mail } from 'lucide-react';

interface ResultSummaryProps {
  questions: Question[];
  answers: UserAnswer[];
  onRestart: () => void;
  onReview: () => void;
}

export function ResultSummary({ questions, answers, onRestart, onReview }: ResultSummaryProps) {
  const correct = answers.filter((a, i) => a === questions[i].answerIndex).length;
  const skipped = answers.filter(a => a === 'skipped' || a === null).length;
  const wrong = questions.length - correct - skipped;
  const percentage = Math.round((correct / questions.length) * 100);

  const getRank = () => {
    if (percentage >= 90) return { title: 'Master of Networks', sub: 'Outstanding! You are fully prepared for the exit exam.', color: 'text-brand' };
    if (percentage >= 75) return { title: 'Circuit Specialist', sub: 'Great work! Just a few more reviews and you\'ll be perfect.', color: 'text-emerald-400' };
    if (percentage >= 60) return { title: 'Steady Engineer', sub: 'Good foundation. Focus on your weak topics.', color: 'text-amber-400' };
    return { title: 'Apprentice', sub: 'Keep practicing! Review the module explanations carefully.', color: 'text-rose-400' };
  };

  const rank = getRank();

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-block p-4 bg-brand/10 rounded-full mb-6 relative">
          <Trophy className="w-12 h-12 text-brand" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-brand/20 rounded-full blur-xl -z-10" 
          />
        </div>
        <h2 className="text-4xl font-bold mb-2">Exam Results</h2>
        <p className="text-slate-400">Analysis complete. Processing performance data...</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard label="Accuracy" value={`${percentage}%`} sub="Correct answers" />
        <StatCard label="Success Ratio" value={`${correct} / ${questions.length}`} sub="Raw score" color="text-brand" />
        <StatCard label="Efficiency" value={`${Math.round((questions.length - skipped) / questions.length * 100)}%`} sub="Completion rate" />
      </div>

      <div className="glass rounded-3xl p-8 sm:p-12 mb-12 text-center border border-brand/20 bg-linear-to-b from-brand/5 to-transparent">
        <h3 className={rank.color + " text-2xl font-bold mb-4 tracking-tight uppercase"}>{rank.title}</h3>
        <p className="text-slate-300 text-lg mb-8 leading-relaxed italic">"{rank.sub}"</p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Button onClick={onRestart} className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Try Again
          </Button>
          <Button onClick={onReview} variant="ghost" className="flex items-center gap-2">
            <Search className="w-4 h-4" /> Detailed Review
          </Button>
        </div>
      </div>

      <footer className="pt-12 border-t border-white/5 text-center">
        <div className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
          <p className="text-sm font-mono tracking-[0.2em] text-slate-400 uppercase">
            Prepared by <span className="text-brand font-bold">Anania</span>
          </p>
          <div className="flex gap-4 mt-2">
            <a href="mailto:ananiasolomon2019@gmail.com" className="text-xs hover:text-brand flex items-center gap-1">
              <Mail className="w-3 h-3" /> Contact
            </a>
            <span className="text-slate-700">|</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-tighter">ECE Network Analysis & Synthesis</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ label, value, sub, color = "text-white" }: { label: string; value: string; sub: string; color?: string }) {
  return (
    <div className="glass rounded-2xl p-6 border border-white/5">
      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">{label}</span>
      <div className={color + " text-3xl font-bold mb-1 font-display tracking-tight"}>{value}</div>
      <span className="text-xs text-slate-400 italic leading-tight">{sub}</span>
    </div>
  );
}
