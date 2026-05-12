import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { Network, Zap, Book, ShieldCheck, ArrowRight } from 'lucide-react';
import { QUESTIONS } from '../data/questions';

interface HomeProps {
  onStart: (course?: string) => void;
  questionCount: number;
  courses: string[];
}

export function Home({ onStart, questionCount, courses }: HomeProps) {
  return (
    <div className="flex flex-col min-h-screen bg-surface-bg">
      <header className="h-16 flex items-center justify-between px-8 border-b border-surface-muted bg-surface-card">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-brand rounded flex items-center justify-center text-surface-bg font-black italic shadow-[0_0_15px_rgba(245,158,11,0.2)]">N</div>
          <h1 className="text-xl font-serif italic tracking-wide text-brand">Professional Exit Exam Prep</h1>
        </div>
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex gap-6 text-[10px] uppercase tracking-[0.2em] text-text-secondary select-none">
            <span className="text-white border-b border-brand pb-1 capitalize">Practice Exams</span>
            <span className="hover:text-white transition-colors cursor-pointer capitalize">Course Modules</span>
            <span className="hover:text-white transition-colors cursor-pointer capitalize">Performance</span>
          </nav>
          <div className="h-8 w-[1px] bg-surface-muted hidden md:block"></div>
          <span className="text-[10px] font-medium uppercase tracking-tighter opacity-40">Access V4.2</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center px-8 py-10 bg-radial-at-t from-[#161618] to-surface-bg">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start w-full">
          <motion.div
             initial={{ opacity: 0, x: -40 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="pt-10"
          >
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 rounded-full bg-brand/5 border border-brand/20 text-brand font-mono">
              <Zap className="w-3 h-3 fill-current" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Full Curriculum Protocol</span>
            </div>
            
            <h1 className="text-6xl sm:text-7xl font-serif italic mb-8 leading-[1.05] text-white">
              Engineering<br/>
              <span className="text-brand">Excellence</span> <br/>
              Simulated.
            </h1>

            <p className="text-text-secondary text-lg mb-10 leading-relaxed max-w-lg italic font-light">
              Master every module from your engineering curriculum. From Circuit Analysis to Signal Processing and C++ Programming.
            </p>

            <div className="flex flex-col gap-4">
              <Button 
                onClick={() => onStart()} 
                className="w-fit px-12 py-5 text-sm uppercase tracking-[0.2em] font-bold bg-brand text-surface-bg hover:scale-105 transition-transform shadow-[0_20px_50px_rgba(245,158,11,0.15)] flex items-center gap-3"
              >
                Comprehensive Mock
                <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-[10px] font-mono text-text-muted uppercase tracking-[0.3em] ml-2">
                Evaluates all {courses.length} domain specializations
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-surface-card rounded-[2.5rem] p-1 border border-white/10 shadow-2xl relative z-10 overflow-hidden">
              <div className="bg-[#0c0c0e] rounded-[2.3rem] p-8 md:p-10 border border-white/5">
                <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-[0.3em] mb-8 flex items-center gap-4 before:h-px before:flex-1 before:bg-white/5 after:h-px after:flex-1 after:bg-white/5">
                  Specialized Modules
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar p-1">
                  {courses.map((course) => {
                    const count = QUESTIONS.filter(q => (q.course || "Network Analysis & Synthesis") === course).length;
                    return (
                      <button
                        key={course}
                        onClick={() => onStart(course)}
                        className="text-left group relative"
                      >
                        <div className="bg-surface-bg border border-white/5 p-6 rounded-2xl group-hover:border-brand/40 group-hover:bg-brand/5 transition-all duration-300">
                          <div className="flex items-start justify-between mb-4">
                             <div className="p-2 bg-brand/10 rounded-lg text-brand group-hover:scale-110 transition-transform">
                                <Book className="w-5 h-5" />
                             </div>
                             <div className="text-[10px] font-mono text-brand/40 group-hover:text-brand transition-colors">
                               {count} Q
                             </div>
                          </div>
                          <h4 className="text-sm font-bold text-white mb-1 group-hover:text-brand transition-colors line-clamp-1">{course}</h4>
                          <p className="text-[10px] text-text-muted uppercase tracking-widest font-mono">Specialized Protocol</p>
                          
                          <div className="mt-4 flex items-center gap-2 text-[9px] text-brand font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            <span>INITIALIZE MODULE</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  {courses.length === 0 && (
                    <p className="text-text-muted text-center py-10 italic col-span-2">Initial questions mapped only to General Network Analysis. Add more categorization to filter.</p>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-card bg-surface-muted flex items-center justify-center text-[10px] font-black text-brand italic">
                        {courses[i-1]?.charAt(0) || 'E'}
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] font-mono text-brand font-bold uppercase tracking-widest">
                    {questionCount} Total Questions
                  </p>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-brand/5 blur-[100px] rounded-full animate-pulse" />
          </motion.div>
        </div>
      </main>


      <footer className="h-14 border-t border-surface-muted bg-surface-card flex items-center justify-between px-8 text-[11px] text-text-muted uppercase tracking-[0.2em] font-medium">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Core Connectivity Active</span>
        </div>
        <p>
          Prepared by <span className="text-brand font-bold">Anania</span>
        </p>
        <div className="hidden sm:block">
           Professional Engineering Suite © 2024
        </div>
      </footer>
    </div>
  );
}

function ModuleItem({ icon, label, desc }: { icon: any, label: string, desc: string }) {
  return (
    <div className="flex gap-6 group hover:translate-x-1 transition-transform cursor-default">
      <div className="p-3 bg-brand/5 rounded-xl text-brand h-fit shrink-0 border border-brand/10 group-hover:bg-brand/10 transition-colors shadow-[0_0_15px_rgba(245,158,11,0.05)]">
        {icon}
      </div>
      <div>
        <h4 className="text-base font-bold text-white mb-1 leading-none">{label}</h4>
        <p className="text-xs text-text-secondary leading-normal italic font-light">{desc}</p>
      </div>
    </div>
  );
}

function FeatureItem({ icon, label, desc }: { icon: any, label: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="p-2 bg-brand/10 rounded-lg text-brand h-fit shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-100 mb-0.5">{label}</h4>
        <p className="text-xs text-slate-500 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
