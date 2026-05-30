import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Heart, Siren, TriangleAlert, ThumbsUp, HelpCircle } from 'lucide-react';

interface ConfirmScreenProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const SIDE_EFFECTS = [
  "⚠️ Extreme likelihood of over-eating delicious food.",
  "⚠️ Severe risk of hand-holding in broad daylight.",
  "⚠️ Spontaneous bursts of laughter at terrible dad jokes.",
  "⚠️ Intrusive thoughts about stealing my comfortable hoodies.",
  "⚠️ Exposure to premium quality pampering with NO escape options."
];

export default function ConfirmScreen({ onConfirm, onCancel }: ConfirmScreenProps) {
  const [checkedTerms, setCheckedTerms] = useState({
    adventure: true,
    hugs: true,
    noRefunds: true
  });

  const [hovered, setHovered] = useState(false);
  const [hoverHearts, setHoverHearts] = useState<{ id: number; left: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    if (!hovered) {
      const timeout = setTimeout(() => {
        setHoverHearts([]);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    const interval = setInterval(() => {
      setHoverHearts((prev) => {
        const nextId = Date.now() + Math.random();
        const newHeart = {
          id: nextId,
          left: Math.random() * 85 + 7, // 7% to 92% wide
          size: Math.random() * 12 + 10,  // size 10 to 22
          duration: Math.random() * 0.8 + 1.2 // duration 1.2 to 2 seconds
        };
        return [...prev.slice(-14), newHeart];
      });
    }, 150);

    return () => clearInterval(interval);
  }, [hovered]);

  return (
    <motion.div
      id="confirm-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="max-w-xl w-full text-rose-955 select-none overflow-y-auto max-h-[90vh] custom-scrollbar pb-4 font-sans"
    >
      <div id="confirm-card" className="bg-white/20 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden border border-white/45 p-6 sm:p-8">
        
        {/* Siren Warning Header */}
        <div id="confirm-header" className="text-center mb-6">
          <div id="warning-badge" className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-600/20 backdrop-blur-md text-rose-900 rounded-full border border-rose-600/35 text-[10px] font-black uppercase tracking-[0.2em] mb-3 animate-pulse">
            <Siren size={14} className="text-rose-600 animate-spin" /> Critical Warning Area
          </div>
          
          <h2 id="confirm-title" className="font-display font-black text-2xl sm:text-3xl text-rose-900 tracking-tight leading-none px-4">
            ARE YOU SURE?! 🤔⚠️
          </h2>
          <p id="confirm-sub" className="text-rose-800/80 text-xs mt-1.5 font-semibold">
            Please read the legalities below before sealing your destiny.
          </p>
        </div>

        {/* Humorous Big Contract Statement */}
        <div id="statement-box" className="bg-white/35 p-5 rounded-3xl border border-white/50 text-center mb-6 shadow-inner">
          <p id="contract-warning-text" className="text-sm font-bold text-rose-950 leading-relaxed">
            "By clicking <span className="text-rose-600 uppercase font-black">Yes</span>, you agree to embark on an adventure of questionable decisions and possibly great food. Side effects may include excessive laughter, a rapid heart rate, and a high potential for romantic exploits. <span className="underline">Proceed at your own risk!</span>"
          </p>
        </div>

        {/* Detailed Exaggerated Risk Disclosures */}
        <div id="side-effects-section" className="space-y-3 mb-6">
          <label id="side-effects-label" className="block text-[10px] font-mono font-black tracking-[0.15em] text-rose-900/80 uppercase">
            Known Side Effects may include:
          </label>
          <div id="side-effects-list" className="space-y-2.5">
            {SIDE_EFFECTS.map((effect, idx) => (
              <div 
                id={`effect-item-${idx}`} 
                key={idx} 
                className="flex items-start gap-3 p-3 bg-white/10 rounded-2xl border border-white/20 text-xs font-semibold text-rose-900"
              >
                <div id={`effect-bullet-${idx}`} className="text-rose-600 shrink-0 mt-0.5">
                  <TriangleAlert size={15} />
                </div>
                <span>{effect}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Consent Checkboxes */}
        <div id="consent-terms" className="space-y-2 mb-6 bg-white/15 p-4 rounded-3xl border border-white/25">
          <span id="consent-title" className="block text-[10px] font-mono font-black tracking-[0.15em] text-rose-900/80 uppercase mb-2">
            Affection Disclosures
          </span>
          
          <button
            id="term-adventure-btn"
            type="button"
            onClick={() => setCheckedTerms(prev => ({ ...prev, adventure: !prev.adventure }))}
            className="flex items-start gap-3 w-full text-left cursor-pointer"
          >
            <div id="box-adventure" className={`mt-0.5 w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
              checkedTerms.adventure ? 'bg-rose-600 border-rose-600 text-white' : 'border-rose-900/30 bg-transparent'
            }`}>
              {checkedTerms.adventure && (
                <Heart size={10} fill="currentColor" />
              )}
            </div>
            <span className="text-xs font-bold text-rose-950 leading-tight">
              I self-proclaim to be a fan of good food & fun times under default operations.
            </span>
          </button>

          <button
            id="term-hugs-btn"
            type="button"
            onClick={() => setCheckedTerms(prev => ({ ...prev, hugs: !prev.hugs }))}
            className="flex items-start gap-3 w-full text-left cursor-pointer pt-2"
          >
            <div id="box-hugs" className={`mt-0.5 w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
              checkedTerms.hugs ? 'bg-rose-600 border-rose-600 text-white' : 'border-rose-900/30 bg-transparent'
            }`}>
              {checkedTerms.hugs && (
                <Heart size={10} fill="currentColor" />
              )}
            </div>
            <span className="text-xs font-bold text-rose-950 leading-tight">
              I accept responsibility for any sudden outbursts of affection or hand holdings.
            </span>
          </button>

          <button
            id="term-refunds-btn"
            type="button"
            onClick={() => setCheckedTerms(prev => ({ ...prev, noRefunds: !prev.noRefunds }))}
            className="flex items-start gap-3 w-full text-left cursor-pointer pt-2"
          >
            <div id="box-refunds" className={`mt-0.5 w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
              checkedTerms.noRefunds ? 'bg-rose-600 border-rose-600 text-white' : 'border-rose-900/30 bg-transparent'
            }`}>
              {checkedTerms.noRefunds && (
                <Heart size={10} fill="currentColor" />
              )}
            </div>
            <span className="text-xs font-bold text-rose-950 leading-tight">
              I acknowledge there are absolutely NO REFUNDS or cancellations allowed.
            </span>
          </button>
        </div>

        {/* Action Controls */}
        <div id="confirm-actions" className="flex flex-col gap-3.5 items-center justify-center mt-6 w-full relative overflow-visible">
          
          {/* Extremely prominent and slightly obnoxious Yes button wrapper for overflow-visible floating hearts */}
          <div className="relative w-full overflow-visible flex justify-center">
            
            {/* Live Floating Hearts trail triggered by hovered state */}
            <AnimatePresence>
              {hoverHearts.map((heart) => (
                <motion.div
                  key={heart.id}
                  initial={{ opacity: 0, y: 10, scale: 0.3, rotate: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0.8, 0], 
                    y: -140, 
                    x: Math.sin(heart.id) * 35, 
                    scale: [0.3, 1.2, 0.6],
                    rotate: [0, Math.sin(heart.id) * 30]
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    duration: heart.duration, 
                    ease: "easeOut" 
                  }}
                  className="absolute pointer-events-none text-rose-500/95 z-30"
                  style={{
                    left: `${heart.left}%`,
                    bottom: '80%', // spawns near index of the button
                  }}
                >
                  <Heart size={heart.size} fill="currentColor" />
                </motion.div>
              ))}
            </AnimatePresence>

            <motion.button
              id="obnoxious-yes-btn"
              onClick={onConfirm}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              animate={{
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 15px 30px -10px rgba(225, 29, 72, 0.4)",
                  "0 20px 40px -5px rgba(225, 29, 72, 0.6)",
                  "0 15px 30px -10px rgba(225, 29, 72, 0.4)"
                ]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.12, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center gap-2 px-10 py-5 bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 text-white font-display font-black text-xl rounded-2xl cursor-pointer relative overflow-hidden transition-all group animate-none"
            >
              <motion.div
                id="yes-glow"
                className="absolute inset-0 bg-white/20"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
              <Heart size={22} fill="currentColor" className="animate-bounce" id="obnoxious-button-heart" />
              <span>YES, PROCEED AT MY OWN RISK! 🚨😍</span>
            </motion.button>
          </div>

          {/* Sincere / playful Cold Feet button */}
          <button
            id="cold-feet-btn"
            onClick={onCancel}
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/40 hover:bg-white/60 text-rose-955 font-display font-bold text-sm rounded-2xl border border-white/50 transition-all duration-300 cursor-pointer"
          >
            <span>Wait, I have cold feet... 🧊🦵</span>
          </button>
        </div>

        {/* Footer info lock */}
        <div id="confirm-footer" className="text-center text-[10px] text-rose-900/40 font-bold tracking-[0.25em] uppercase mt-5">
          PROTECTIVE LOVE PROTOCOLS ENGAGED
        </div>

      </div>
    </motion.div>
  );
}
