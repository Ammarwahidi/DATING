import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShieldAlert, Sparkles, Volume2, VolumeX } from 'lucide-react';
import askingMascot from '../assets/images/asking_mascot_1780138117268.png';

interface ProposalScreenProps {
  onAccept: () => void;
}

const GUILT_TRIPS = [
  "Are you absolutely sure? 🥺",
  "But... I bought nice socks for this! 🧦",
  "I'll let you steal all my hoodies, forever! 🧥",
  "No Javascript talk, I promise! 💻🚫",
  "Think of the kittens! They want us to go! 🐱",
  "I will personally cook your favorite meal! 🍲",
  "Even my dog is rooting for us! 🐕",
  "Is that your final answer? 😢",
  "What if I buy you a giant boba? 🧋",
  "Okay, now you're just clicking NO to see these prompts! 😂",
  "System Error: Deletion of Boyfriend of the Year applet failed 🚫",
  "I'll give you half of my fries. This is a legally-binding promise. 🍟",
  "Pleeeease? With a cherry on top? 🍒",
  "Okay, I'll do your laundry for a week! 🧺",
  "Look at this cute cat. Do it for the cat. 🐾"
];

const FUNNY_SUBTITLES = [
  "No pressure, but a tiny cute fairy loses its wings every time someone says NO.",
  "Warning: Clicking 'No' triggers extreme puppy eyes mode.",
  "An interactive, highly authorized date request protocol.",
  "Yes is the only logical choice in this simulation.",
  "Guaranteed 100% laugh-filled experience, or your dinner back!"
];

export default function ProposalScreen({ onAccept }: ProposalScreenProps) {
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [currentGuiltTrip, setCurrentGuiltTrip] = useState("");
  const [subtitle, setSubtitle] = useState(FUNNY_SUBTITLES[0]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pulseMilestone, setPulseMilestone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const attemptNum = noCount + 1;
    if (noCount > 0 && attemptNum % 5 === 0) {
      setPulseMilestone(true);
      const timer = setTimeout(() => setPulseMilestone(false), 1200);
      return () => clearTimeout(timer);
    }
  }, [noCount]);

  useEffect(() => {
    // Alternate funny subtitles over time
    const interval = setInterval(() => {
      setSubtitle(FUNNY_SUBTITLES[Math.floor(Math.random() * FUNNY_SUBTITLES.length)]);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const playSynthSound = (type: 'beep' | 'success' | 'squeak') => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      if (type === 'beep') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150 + Math.random() * 100, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.2);
        
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'squeak') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const now = ctx.currentTime;
        
        // A playful 120ms squeak that starts at mid frequency and sweeps rapidly upwards to high frequency
        osc.frequency.setValueAtTime(320 + Math.random() * 80, now);
        osc.frequency.exponentialRampToValueAtTime(1100 + Math.random() * 200, now + 0.12);
        
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'success') {
        const now = ctx.currentTime;
        // Harmonic major chord chime
        const freqs = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.1, now + idx * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.4);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.5);
        });
      }
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  const handleNoInteraction = () => {
    playSynthSound('squeak');
    setNoCount((prev) => prev + 1);
    setCurrentGuiltTrip(GUILT_TRIPS[noCount % GUILT_TRIPS.length]);

    // Teleport the button safely
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const btnWidth = 120;
      const btnHeight = 44;

      // Restrict position to stay inside proposal screen container bounds
      const maxX = (containerRect.width / 2) - btnWidth;
      const minX = -(containerRect.width / 2) + btnWidth;
      const maxY = (containerRect.height / 2) - btnHeight;
      const minY = -(containerRect.height / 2) + btnHeight;

      const randomX = Math.random() * (maxX - minX) + minX;
      const randomY = Math.random() * (maxY - minY) + minY;

      setNoPosition({ x: randomX, y: randomY });
    }
  };

  const handleYes = () => {
    playSynthSound('success');
    onAccept();
  };

  // Yes button scaling factor (increases as girlfriend tries to click layout and fails)
  const yesScale = Math.min(1 + noCount * 0.12, 2.5);

  return (
    <div 
      id="proposal-container"
      ref={containerRef} 
      className="relative flex flex-col justify-between items-center bg-white/20 backdrop-blur-xl rounded-[40px] p-8 shadow-2xl border border-white/30 max-w-lg w-full min-h-[590px] overflow-hidden text-center select-none"
    >
      {/* Sound Toggle */}
      <div id="sound-toggle-wrapper" className="absolute top-4 right-4 z-10">
        <button
          id="sound-toggle-btn"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-xl bg-white/30 text-rose-850 hover:bg-white/50 border border-white/40 transition-colors"
          title={soundEnabled ? "Mute silly sound effects" : "Enable silly sound effects"}
        >
          {soundEnabled ? <Volume2 size={20} id="sound-on-icon" className="text-rose-800" /> : <VolumeX size={20} id="sound-off-icon" className="text-rose-805" />}
        </button>
      </div>

      {/* Floating Sparkles and Hearts representing affection */}
      <div id="proposal-decorations" className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-12 left-6 text-rose-500/40"
        >
          <Heart size={24} fill="currentColor" id="floating-heart-left" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 right-6 text-rose-500/40"
        >
          <Heart size={20} id="floating-heart-right" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute top-24 right-10 text-rose-600/60"
        >
          <Sparkles size={16} id="floating-sparkle-right" />
        </motion.div>
      </div>

      {/* Header with romantic and hilarious title */}
      <div id="proposal-header" className="flex flex-col items-center gap-1 mt-2 z-10">
        <div id="proposal-hearts-row" className="flex items-center gap-1.5 text-rose-600 mb-1">
          <Heart id="header-heart-1" size={18} fill="currentColor" className="animate-pulse" />
          <span id="header-love-tag" className="text-[10px] font-mono font-bold tracking-[0.2em] text-rose-700/90 uppercase bg-white/35 px-3 py-1 rounded-full border border-white/40 shadow-sm">
            Official Inquiry
          </span>
          <Heart id="header-heart-2" size={18} fill="currentColor" className="animate-pulse delay-75" />
        </div>
        <h1 id="proposal-main-title" className="font-display font-black text-3xl sm:text-4xl text-rose-900 tracking-tight leading-tight px-4">
          Will you go out with me?
        </h1>
        <p id="proposal-subtitle" className="text-xs text-rose-850/80 max-w-xs font-sans h-8 mt-1.5 font-medium italic transition-all duration-300">
          {subtitle}
        </p>
      </div>

      {/* Funny illustration state transitions */}
      <div id="proposal-mascot-wrapper" className="my-4 flex flex-col justify-center items-center z-10 relative">
        <motion.div
          id="mascot-motion"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative"
        >
          <img
            id="asking-mascot-img"
            src={askingMascot}
            alt="Mascot pleading with rose"
            className="w-48 h-48 sm:w-56 sm:h-56 object-contain drop-shadow-md select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          {/* Reactive visual state indicators */}
          {noCount > 0 && (
            <motion.div
              id="rejection-guilt-bubble"
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              key={noCount}
              className="absolute -top-6 -right-2 bg-white/70 backdrop-blur-md border border-white/65 text-rose-955 text-xs py-2 px-3.5 shadow-md rounded-2xl max-w-[150px] font-semibold leading-tight text-center"
            >
              {currentGuiltTrip}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Reactive Fun Statistics Meter */}
      <div id="proposal-fun-specs" className="w-full bg-white/30 rounded-3xl py-3 px-5 border border-white/40 z-10 text-left">
        <motion.div 
          id="specs-header-row" 
          animate={pulseMilestone ? {
            scale: [1, 1.05, 0.98, 1.03, 1],
            textShadow: [
              "0 0 0px rgba(225, 29, 72, 0)",
              "0 0 12px rgba(225, 29, 72, 0.95)",
              "0 0 4px rgba(225, 29, 72, 0.6)",
              "0 0 8px rgba(225, 29, 72, 0.85)",
              "0 0 0px rgba(225, 29, 72, 0)"
            ],
            color: [
              "rgb(159, 18, 57)",
              "rgb(225, 29, 72)",
              "rgb(159, 18, 57)"
            ]
          } : {}}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="flex justify-between items-center text-[11px] text-rose-800 font-mono mb-1 select-none"
        >
          <span> boyfriend_persistence.sh</span>
          <span className={`transition-transform duration-300 ${pulseMilestone ? 'scale-110 font-black' : 'font-bold'}`}>Attempt #{noCount + 1}</span>
        </motion.div>
        <motion.div 
          id="specs-bar-track" 
          animate={pulseMilestone ? {
            scale: [1, 1.03, 0.99, 1]
          } : {}}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="w-full bg-white/40 rounded-full h-1.5 overflow-hidden"
        >
          <div 
            id="specs-bar-fill"
            className="bg-rose-600 h-full rounded-full transition-all duration-300" 
            style={{ width: `${Math.min(noCount * 8 + 10, 100)}%` }}
          />
        </motion.div>
        {noCount > 5 && (
          <div id="hijack-system-alert" className="flex items-center gap-1 text-[10px] text-rose-900 font-mono font-bold mt-1.5 animate-pulse">
            <ShieldAlert size={12} /> Warning: Love core temperature rising!
          </div>
        )}
      </div>

      {/* Interactive Action Buttons */}
      <div id="proposal-actions" className="relative flex justify-center items-center gap-4 w-full h-24 mt-4 z-20">
        
        {/* Giant growing YES button */}
        <motion.button
          id="proposal-yes-btn"
          onClick={handleYes}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ scale: yesScale }}
          className="flex items-center justify-center gap-2 bg-rose-600 text-white font-display font-black text-lg rounded-2xl px-10 py-3.5 shadow-xl shadow-rose-300/40 cursor-pointer overflow-hidden relative z-30 transition-all duration-300"
        >
          <motion.div
            id="yes-glow"
            className="absolute inset-0 bg-white/20"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <Heart size={18} fill="currentColor" id="yes-btn-heart" />
          <span>YES! 😍</span>
        </motion.button>

        {/* Evasive evader NO button */}
        <AnimatePresence>
          <motion.button
            id="proposal-no-btn"
            ref={noButtonRef}
            aria-live="polite"
            onMouseEnter={handleNoInteraction}
            onClick={handleNoInteraction}
            animate={{ x: noPosition.x, y: noPosition.y }}
            transition={{ type: "spring", damping: 14, stiffness: 120 }}
            className={`whitespace-nowrap bg-white/45 hover:bg-white/60 text-rose-950 font-bold py-2.5 px-6 rounded-2xl border border-white/55 shadow-sm ${
              noCount > 0 ? 'absolute z-40' : 'relative z-20'
            }`}
          >
            {noCount === 0 ? "No 😡" : "Huh? 🤨"}
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Humble Footer */}
      <div id="proposal-footer" className="text-[10px] text-rose-900/40 font-bold tracking-[0.25em] uppercase mt-2 z-10">
        Non-Binding Agreement • Love Dept v3.5
      </div>
    </div>
  );
}
