import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Zap, ArrowRight, ShieldAlert } from 'lucide-react';
import { Button } from './ui/Button';

interface LoginProps {
  onLogin: (success: boolean) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate a brief check
    setTimeout(() => {
      if (password === 'asat39787') {
        onLogin(true);
      } else {
        setError(true);
        setIsSubmitting(false);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col items-center justify-center p-6 bg-radial-at-t from-[#1a1a1c] to-surface-bg">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-surface-card border border-surface-muted rounded-[2.5rem] p-1 shadow-2xl overflow-hidden mb-8">
          <div className="bg-[#0c0c0e] rounded-[2.3rem] p-10 border border-white/5 relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Lock className="w-32 h-32" />
            </div>

            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-14 h-14 bg-brand rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                <ShieldAlert className="w-8 h-8 text-surface-bg" />
              </div>
              <h1 className="text-3xl font-serif italic text-white mb-2">Restricted Access</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-mono">Professional Assessment Protocol</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-text-secondary mb-3 ml-1 font-bold">
                  Authentication Token
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-text-muted group-focus-within:text-brand transition-colors" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError(false);
                    }}
                    placeholder="ENTER PROTOCOL KEY"
                    className="block w-full pl-11 pr-4 py-4 bg-surface-bg border border-surface-muted rounded-xl text-white placeholder:text-text-muted/30 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all font-mono text-sm tracking-widest"
                  />
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-lg flex items-center gap-3"
                >
                  <div className="w-1 h-1 bg-rose-500 rounded-full animate-pulse"></div>
                  <p className="text-[10px] uppercase tracking-widest text-rose-500 font-bold">Invalid Security Token</p>
                </motion.div>
              )}

              <Button 
                type="submit" 
                disabled={isSubmitting || !password}
                className="w-full py-5 text-sm uppercase tracking-[0.2em] font-bold group"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    Validating...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Access System
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-text-muted">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-brand" />
            <span>Encrypted Session V4.2</span>
          </div>
          <p>© 2024 Professional Engineering Suite</p>
        </div>
      </motion.div>
    </div>
  );
}
