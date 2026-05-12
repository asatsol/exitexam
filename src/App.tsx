import { useState, useMemo, useCallback, useEffect } from 'react';
import { QUESTIONS } from './data/questions';
import { ExamState, UserAnswer } from './types';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Header } from './components/layout/Header';
import { ProgressBar } from './components/ui/ProgressBar';
import { QuestionCard } from './components/quiz/QuestionCard';
import { NavigationGrid } from './components/quiz/NavigationGrid';
import { ResultSummary } from './components/quiz/ResultSummary';
import { Button } from './components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, SkipForward } from 'lucide-react';

const INITIAL_STATE: ExamState = {
  currentQuestionIndex: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  revealed: new Array(QUESTIONS.length).fill(false),
  isExamComplete: false,
  startTime: null,
  endTime: null,
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState<'home' | 'exam' | 'results'>('home');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [reviewMode, setReviewMode] = useState(false);

  const filteredQuestions = useMemo(() => {
    if (!selectedCourse) return QUESTIONS;
    return QUESTIONS.filter(q => (q.course || "Network Analysis & Synthesis") === selectedCourse);
  }, [selectedCourse]);

  const [state, setState] = useState<ExamState>(() => ({
    ...INITIAL_STATE,
    answers: new Array(QUESTIONS.length).fill(null),
    revealed: new Array(QUESTIONS.length).fill(false),
  }));

  const courses = useMemo(() => {
    const set = new Set(QUESTIONS.map(q => q.course || "Network Analysis & Synthesis"));
    return Array.from(set).filter(Boolean);
  }, []);

  // Load auth state from session storage for persistence during the session
  useEffect(() => {
    const auth = sessionStorage.getItem('asat_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      sessionStorage.setItem('asat_auth', 'true');
    }
  };

  const currentQuestion = filteredQuestions[state.currentQuestionIndex];
  const progress = Math.round(((state.currentQuestionIndex + 1) / filteredQuestions.length) * 100);
  
  const score = useMemo(() => {
    return state.answers.reduce((acc, ans, idx) => {
      if (ans !== null && ans !== 'skipped' && ans === filteredQuestions[idx]?.answerIndex) {
        return acc + 1;
      }
      return acc;
    }, 0);
  }, [state.answers, filteredQuestions]);

  const totalAnswered = useMemo(() => {
    return state.answers.filter(a => a !== null && a !== 'skipped').length;
  }, [state.answers]);

  const startExam = (course?: string) => {
    const targetCourse = course || null;
    setSelectedCourse(targetCourse);
    const questionsToUse = targetCourse 
      ? QUESTIONS.filter(q => (q.course || "Network Analysis & Synthesis") === targetCourse)
      : QUESTIONS;

    setState({ 
      ...INITIAL_STATE, 
      answers: new Array(questionsToUse.length).fill(null),
      revealed: new Array(questionsToUse.length).fill(false),
      startTime: Date.now() 
    });
    setView('exam');
    setReviewMode(false);
  };

  const handleSelectAnswer = (index: number) => {
    if (state.revealed[state.currentQuestionIndex] && !reviewMode) return;
    
    const newAnswers = [...state.answers];
    const newRevealed = [...state.revealed];
    
    newAnswers[state.currentQuestionIndex] = index;
    newRevealed[state.currentQuestionIndex] = true;
    
    setState(prev => ({
      ...prev,
      answers: newAnswers,
      revealed: newRevealed
    }));
  };

  const navigate = (delta: number) => {
    const nextIndex = state.currentQuestionIndex + delta;
    if (nextIndex >= 0 && nextIndex < filteredQuestions.length) {
      setState(prev => ({ ...prev, currentQuestionIndex: nextIndex }));
    }
  };

  const skipQuestion = () => {
    const newAnswers = [...state.answers];
    const newRevealed = [...state.revealed];
    
    newAnswers[state.currentQuestionIndex] = 'skipped';
    newRevealed[state.currentQuestionIndex] = true;
    
    setState(prev => ({
      ...prev,
      answers: newAnswers,
      revealed: newRevealed,
      currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, filteredQuestions.length - 1)
    }));
  };

  const finishExam = () => {
    if (window.confirm('Are you sure you want to finish the exam?')) {
      setState(prev => ({ ...prev, isExamComplete: true, endTime: Date.now() }));
      setView('results');
    }
  };

  const showResults = () => {
    setView('results');
  };

  const enterReviewMode = () => {
    setReviewMode(true);
    setState(prev => ({ ...prev, currentQuestionIndex: 0 }));
    setView('exam');
  };

  const restart = () => {
     if (window.confirm('Reset all progress and restart?')) {
        startExam();
     }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (view === 'home') {
    return <Home onStart={startExam} questionCount={QUESTIONS.length} courses={courses} />;
  }

  if (view === 'results') {
    return (
      <ResultSummary 
        questions={filteredQuestions} 
        answers={state.answers} 
        onRestart={() => startExam(selectedCourse || undefined)}
        onReview={enterReviewMode}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg select-none">
      <Header 
        score={score} 
        totalAnswered={totalAnswered} 
        onFinish={finishExam}
        isComplete={state.isExamComplete}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full overflow-y-auto">
          
          <main className="lg:col-span-8 flex flex-col h-full self-stretch">
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-brand font-bold font-mono">Progress Overview</p>
                <p className="text-xs text-text-secondary font-mono tracking-tighter italic">Phase {state.currentQuestionIndex + 1} of {filteredQuestions.length}</p>
              </div>
              <ProgressBar progress={progress} />
            </div>

            <div className="flex-1 bg-radial-at-t from-[#161618] to-transparent rounded-3xl">
              <QuestionCard 
                question={currentQuestion}
                currentIndex={state.currentQuestionIndex}
                totalQuestions={filteredQuestions.length}
                userAnswer={state.answers[state.currentQuestionIndex]}
                isRevealed={state.revealed[state.currentQuestionIndex]}
                onSelect={handleSelectAnswer}
                isExamComplete={reviewMode}
              />
            </div>

            <div className="mt-12 flex justify-between items-center py-6 border-t border-surface-muted">
              <Button 
                variant="ghost" 
                onClick={() => navigate(-1)} 
                disabled={state.currentQuestionIndex === 0}
                className="px-8 border-surface-muted hover:bg-white/5"
              >
                Previous Question
              </Button>

              <div className="flex gap-4">
                {!state.revealed[state.currentQuestionIndex] && !reviewMode && (
                  <Button 
                    variant="ghost" 
                    onClick={skipQuestion}
                    className="border-brand/20 text-brand/60 hover:text-brand hover:bg-brand/5"
                  >
                    Flag for Review
                  </Button>
                )}

                <Button 
                   onClick={() => navigate(1)} 
                   disabled={state.currentQuestionIndex === filteredQuestions.length - 1}
                   className="px-12 bg-white text-surface-bg hover:bg-slate-200 border-none font-bold"
                >
                  {state.currentQuestionIndex === filteredQuestions.length - 1 ? 'End Assessment' : 'Next Question'}
                </Button>
              </div>
            </div>
            
            {reviewMode && (
               <div className="text-center italic text-text-muted text-[10px] uppercase tracking-widest mt-6 bg-brand/5 py-2 rounded-lg border border-brand/10">
                  Assessment Review Mode Active • All Zeros and Poles Visible
               </div>
            )}
          </main>

          <aside className="lg:col-span-4 sticky top-12 hidden lg:flex flex-col gap-6">
            <NavigationGrid 
              questions={filteredQuestions}
              current={state.currentQuestionIndex}
              answers={state.answers}
              onNavigate={(idx) => setState(prev => ({ ...prev, currentQuestionIndex: idx }))}
            />
            
            {reviewMode && (
              <Button onClick={() => setView('results')} variant="primary" className="w-full bg-surface-muted text-text-primary hover:bg-slate-700 border-white/5 py-4">
                Return to Scorecard
              </Button>
            )}
          </aside>

        </div>
      </div>

      <footer className="h-12 border-t border-surface-muted bg-surface-card flex items-center justify-between px-8 text-[10px] text-text-muted uppercase tracking-[0.3em] font-medium shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></span>
          <span>Security Level: Active</span>
        </div>
        <p>
          Prepared by <span className="text-white">Anania</span>
        </p>
        <div className="italic">
           NAP-X Suite v4.2.0
        </div>
      </footer>
    </div>
  );
}
