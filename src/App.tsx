import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart } from 'lucide-react';
import ProposalScreen from './components/ProposalScreen';
import ConfirmScreen from './components/ConfirmScreen';
import PlanningScreen from './components/PlanningScreen';
import TicketScreen from './components/TicketScreen';
import { DateConfig, AppPhase } from './types';

export default function App() {
  const [phase, setPhase] = useState<AppPhase>('asking');
  const [config, setConfig] = useState<DateConfig | null>(null);

  const handleAccept = () => {
    setPhase('confirming');
  };

  const handleConfirm = () => {
    setPhase('planning');
  };

  const handleCancelConfirm = () => {
    setPhase('asking');
  };

  const handlePlanSubmit = (dateConfig: DateConfig) => {
    setConfig(dateConfig);
    setPhase('ticket');
  };

  const handleReset = () => {
    setConfig(null);
    setPhase('asking');
  };

  return (
    <div 
      id="app-root"
      className="min-h-screen w-full bg-gradient-to-br from-[#ff9a9e] via-[#fad0c4] to-[#fad0c4] flex flex-col justify-center items-center p-4 sm:p-6 md:p-8 overflow-x-hidden relative font-sans"
    >
      {/* Tiny aesthetic background elements */}
      <div id="ambient-bg-elements" className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-44 h-44 bg-rose-250/20 bg-rose-200/20 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.25, 0.1] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-10 right-10 w-56 h-56 bg-pink-250/20 bg-pink-200/20 rounded-full blur-2xl"
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.main
          id="active-phase-main"
          key={phase}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="w-full flex justify-center items-center z-10"
        >
          {phase === 'asking' && (
            <ProposalScreen onAccept={handleAccept} />
          )}

          {phase === 'confirming' && (
            <ConfirmScreen onConfirm={handleConfirm} onCancel={handleCancelConfirm} />
          )}

          {phase === 'planning' && (
            <PlanningScreen onSubmit={handlePlanSubmit} />
          )}

          {phase === 'ticket' && config && (
            <TicketScreen config={config} onReset={handleReset} />
          )}
        </motion.main>
      </AnimatePresence>

      {/* Floating aesthetic mini-quote */}
      <div id="system-attribution" className="mt-6 flex items-center gap-1 text-[11px] text-rose-450/60 font-medium select-none text-center">
        <span>Made with</span>
        <Heart size={10} fill="currentColor" className="text-rose-500 animate-pulse" />
        <span>especially to unlock date reservations</span>
      </div>
    </div>
  );
}
