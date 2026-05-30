import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Calendar, MapPin, Heart, Clock, Gift, ShieldCheck, Ticket, Sparkles, MessageSquareDot, Play, Pause, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DateConfig, DateMood } from '../types';
import happyMascot from '../assets/images/happy_mascot_1780138135613.png';

interface TicketScreenProps {
  config: DateConfig;
  onReset: () => void;
}

const MOOD_LABELS: Record<DateMood, string> = {
  fancy: "👔 Boujee Fancy (Fine Dining & Glamour)",
  cozy: "🍕 Cozy Chills (Sweatpants & Sofa Snuggles)",
  explore: "🗺️ Cafe Exploration (Arcades & Cafes)",
  surprise: "⚡ Top Secret (Complete surprise itinerary)"
};

const PERK_LABELS: Record<string, string> = {
  photo: "📸 50+ aesthetic Instagram-worthy photos taken of you",
  'no-code': "🚫 Mandatory 24-hour total ban on React/Javascript talk",
  bag: "👜 Purse carrying services (however tiny it is)",
  'french-fries': "🍟 Tax-free snacking rights on my plate",
  door: "🚪 All door openings accompanied by royal bows",
  jokes: "😆 105% laughing rate at your jokes (even bad ones)"
};

export default function TicketScreen({ config, onReset }: TicketScreenProps) {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceAudio, setVoiceAudio] = useState<HTMLAudioElement | null>(null);

  const toggleVoicePlayback = () => {
    if (!config.voiceMemoUrl) return;

    if (isPlaying && voiceAudio) {
      voiceAudio.pause();
      setIsPlaying(false);
    } else {
      if (voiceAudio) {
        voiceAudio.play();
        setIsPlaying(true);
      } else {
        const audio = new Audio(config.voiceMemoUrl);
        audio.play();
        setIsPlaying(true);
        setVoiceAudio(audio);
        audio.onended = () => {
          setIsPlaying(false);
        };
      }
    }
  };

  useEffect(() => {
    return () => {
      if (voiceAudio) {
        voiceAudio.pause();
      }
    };
  }, [voiceAudio]);

  // Dynamic Confetti Engine reacting to the chosen launch level
  useEffect(() => {
    const intensity = config.confettiIntensity || 'moderate';
    
    // Configure duration and density factors
    let duration = 3.5 * 1000;
    let sideCount = 2;
    let centerCount = 1;

    if (intensity === 'sprinkle') {
      duration = 1.5 * 1500;
      sideCount = 0; // only center falling sprinkle
      centerCount = 1;
    } else if (intensity === 'moderate') {
      duration = 3.5 * 1000;
      sideCount = 2;
      centerCount = 1;
    } else if (intensity === 'heavy') {
      duration = 5.5 * 1000;
      sideCount = 5;
      centerCount = 25;
    } else if (intensity === 'nuclear') {
      duration = 11 * 1000; // 11 seconds of glorious lag & happiness!
      sideCount = 18; // heavy side cannon explosions
      centerCount = 75; // massive rainstorm
    }

    const animationEnd = Date.now() + duration;
    let skew = 1;

    (function frame() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return;

      const ticks = Math.min(200, timeLeft / 5);
      skew = Math.max(0.8, skew - 0.001);

      // Raindrop fall particles
      if (centerCount > 0 && Math.random() < (intensity === 'sprinkle' ? 0.15 : 0.45)) {
        confetti({
          particleCount: intensity === 'sprinkle' ? 1 : Math.min(3, Math.floor(centerCount / 10) + 1),
          startVelocity: 0,
          ticks: ticks,
          origin: {
            x: Math.random(),
            y: (Math.random() * skew) - 0.2
          },
          colors: ['#ff3b30', '#ff2d55', '#ff9500', '#ffcc00', '#ff2d55']
        });
      }

      // Side cannon bursts
      if (sideCount > 0 && Math.random() < (intensity === 'heavy' ? 0.35 : intensity === 'nuclear' ? 0.5 : 0.25)) {
        confetti({
          particleCount: sideCount,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.85 },
          colors: ['#ff2d55', '#ffcc00', '#4cd964', '#5ac8fa', '#007aff', '#5856d6']
        });
        confetti({
          particleCount: sideCount,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.85 },
          colors: ['#ff2d55', '#ffcc00', '#4cd964', '#5ac8fa', '#007aff', '#5856d6']
        });
      }

      // Random huge explosions for nuclear mode
      if (intensity === 'nuclear' && Math.random() < 0.2) {
        confetti({
          particleCount: 22,
          angle: Math.random() * 360,
          spread: 100,
          origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.5 + 0.2 },
          colors: ['#ff2d55', '#ffcc00', '#00ffff', '#00e676', '#ea00d9', '#ffee55']
        });
      }

      requestAnimationFrame(frame);
    }());
  }, [config.confettiIntensity]);

  // Generate a random hilarious flight/boarding pass sequence number
  const ticketRefNo = `LV-${Math.floor(1000 + Math.random() * 9000)}-${config.mood.toUpperCase()}`;

  const getSummaryText = () => {
    const perksFormatted = config.perks.map(p => PERK_LABELS[p] || p).join('\n  - ');
    return `🎟️ DATE SCRIPT EXECUTED SUCCESSFULLY! 🎟️

💖 Passenger: Queen of my Heart
✈️ Flight Line: L'Amour Royal
🎫 Ticket Ref: ${ticketRefNo}

✨ Date Vibe: ${MOOD_LABELS[config.mood] || config.mood}
🍽️ Meals Chosen: ${config.food}
📅 Departure: ${config.date}
⏰ Takeoff Time: ${config.time}

🎁 Confirmed VIP Perks:
  - ${perksFormatted || 'Basic flight (No Premium Privileges selected)'}

💬 Special Demands & Mandates:
"${config.customQuestion || (config.voiceMemoUrl ? '[Attached Voice Command Memo 🎙️ (Play live on the ticket site!)]' : 'No specific requests, but general high-quality pampering expected!')}"${config.voiceMemoUrl && config.customQuestion ? '\n🎙️ [Also attached an audio Voice Command Memo!]' : ''}

⚠️ Terms: No cancellations unless pre-negotiated for 50 apology kisses. Now make reservations, boyfriend! 😘`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <motion.div
      id="ticket-container"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="max-w-xl w-full text-rose-955 select-none overflow-y-auto max-h-[90vh] custom-scrollbar pb-4 font-sans"
    >
      {/* Ticket Wrapper */}
      <div id="ticket-body" className="bg-white/40 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden border border-white/40 relative">
        
        {/* Boarding Pass Ribbon */}
        <div id="ticket-header-ribbon" className="bg-rose-600 px-6 py-4.5 text-white flex justify-between items-center">
          <div id="ribbon-brand-group" className="flex items-center gap-2">
            <Ticket className="animate-pulse" size={20} />
            <span id="ribbon-brand-text" className="font-display font-black text-sm tracking-widest uppercase">
              L'Amour Royal Lines
            </span>
          </div>
          <span id="seat-box" className="text-[10px] font-mono font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase">
            Seat: QUEEN_01
          </span>
        </div>

        {/* Boarding Info Card */}
        <div id="ticket-intro" className="p-6 text-center border-b border-dashed border-white/40 relative bg-white/20">
          <div id="avatar-and-confetti" className="relative inline-block mb-3">
            <img
              id="happy-mascot-img"
              src={happyMascot}
              alt="Joyful happy dancing cat"
              className="w-32 h-32 object-contain mx-auto drop-shadow-sm select-none"
              referrerPolicy="no-referrer"
            />
            <div id="confetti-sparks" className="absolute -top-1 -right-1 bg-amber-400 text-white p-1 rounded-full animate-bounce">
              <Sparkles size={14} />
            </div>
          </div>
          
          <h3 id="ticket-greet" className="font-display font-extrabold text-xl text-rose-950">
            BOARDING PASS SECURED! 🎉
          </h3>
          <p id="ticket-pax" className="text-rose-800/80 text-xs mt-1 font-semibold">
            Official date proposal locked. Present code upon departure.
          </p>
        </div>

        {/* Boarding Details Grid */}
        <div id="ticket-grid" className="p-6 grid grid-cols-2 gap-y-4 gap-x-6 border-b border-dashed border-white/40 bg-white/10">
          
          <div id="ticket-field-pax">
            <span id="pax-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Passenger Name</span>
            <span id="pax-val" className="font-display font-bold text-sm text-rose-950">Best Girlfriend in the World 👑</span>
          </div>
          
          <div id="ticket-field-ref">
            <span id="ref-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Ticket Reference</span>
            <span id="ref-val" className="font-mono font-black text-sm text-rose-700">{ticketRefNo}</span>
          </div>

          <div id="ticket-field-date">
            <span id="date-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Departure Date</span>
            <span id="date-val" className="font-display font-bold text-sm text-rose-950 flex items-center gap-1.5 mt-0.5">
              <Calendar size={13} className="text-rose-600" /> {config.date}
            </span>
          </div>

          <div id="ticket-field-time">
            <span id="time-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Boarding Clock</span>
            <span id="time-val" className="font-display font-bold text-sm text-rose-950 flex items-center gap-1.5 mt-0.5">
              <Clock size={13} className="text-rose-600" /> {config.time}
            </span>
          </div>

          <div id="ticket-field-vibe" className="col-span-2">
            <span id="vibe-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Selected Experience Vibe</span>
            <span id="vibe-val" className="font-display font-bold text-sm text-rose-955 block mt-0.5">
              {MOOD_LABELS[config.mood]}
            </span>
          </div>

          <div id="ticket-field-eats" className="col-span-2">
            <span id="eats-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold">Culinary Sustenance</span>
            <span id="eats-val" className="font-display font-bold text-sm text-rose-955 block mt-0.5">
              🍽️ {config.food}
            </span>
          </div>
        </div>

        {/* Selected Perks list */}
        <div id="ticket-perks" className="p-6 border-b border-white/30 bg-white/10">
          <span id="perks-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold mb-2">Activated Premium Perks</span>
          <div id="perks-pills" className="flex flex-col gap-1.5">
            {config.perks.length > 0 ? (
              config.perks.map((p) => (
                <div id={`ticket-perk-item-${p}`} key={p} className="flex items-center gap-2 text-xs text-rose-950 font-semibold">
                  <span className="text-rose-600 shrink-0"><ShieldCheck size={14} fill="currentColor" className="text-white bg-rose-600 rounded-full" /></span>
                  <span>{PERK_LABELS[p] || p}</span>
                </div>
              ))
            ) : (
              <span id="perks-default" className="text-xs text-rose-900/50">Standard general transport rules apply (No VIP luxuries chosen).</span>
            )}
          </div>
        </div>

        {/* Custom Desired Notes or Voice Memo */}
        {(config.customQuestion || config.voiceMemoUrl) && (
          <div id="ticket-notes" className="p-6 border-b border-white/30 bg-white/15 space-y-3">
            <span id="notes-label" className="block text-[10px] uppercase font-mono tracking-wider text-rose-900/50 font-bold mb-1">Queen Instructions / Special Commands</span>
            
            {/* 1. Text Instruction if typed */}
            {config.customQuestion && (
              <div id="notes-bubble" className="flex gap-2 items-start p-3 bg-white/35 rounded-2xl border border-white/50 text-xs text-rose-950 font-bold italic shadow-inner">
                <MessageSquareDot size={16} className="text-rose-600 shrink-0 mt-0.5" />
                <span>"{config.customQuestion}"</span>
              </div>
            )}

            {/* 2. Voice Memo Player if recorded */}
            {config.voiceMemoUrl && (
              <div id="voice-memo-ticket-player" className="bg-white/20 border border-white/45 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-3 shadow-inner">
                
                {/* Audio icon playing/pause */}
                <div id="voice-play-indicator" className="p-3 bg-rose-500 text-white rounded-full shadow-md shrink-0">
                  <Volume2 size={16} className={isPlaying ? "animate-pulse" : ""} />
                </div>
                
                {/* Visual soundwave status */}
                <div className="flex-1 text-left">
                  <span className="block text-[10px] font-mono tracking-wider font-bold text-rose-900/60 uppercase">🎙️ Voice Memo Command</span>
                  <div className="flex gap-1 items-center h-3 mt-1.5 cursor-pointer" onClick={toggleVoicePlayback}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((idx) => (
                      <div
                        key={idx}
                        className={`bg-rose-600 w-1 rounded-full transition-all ${
                          isPlaying ? 'animate-bounce h-3 bg-rose-500' : 'h-1.5 bg-rose-900/40'
                        }`}
                        style={{ animationDelay: isPlaying ? `${idx * 0.05}s` : undefined }}
                      />
                    ))}
                  </div>
                </div>

                {/* Custom Styled Trigger play button */}
                <button
                  id="play-ticket-voice-btn"
                  type="button"
                  onClick={toggleVoicePlayback}
                  className="w-full sm:w-auto px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-95 whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={12} fill="currentColor" />
                      <span>Pause note</span>
                    </>
                  ) : (
                    <>
                      <Play size={12} fill="currentColor" />
                      <span>Hear memo</span>
                    </>
                  )}
                </button>

              </div>
            )}

          </div>
        )}

        {/* Witty Terms and Conditions */}
        <div id="ticket-terms" className="p-6 text-[10px] text-rose-900/60 space-y-1 bg-white/20">
          <span id="terms-title" className="block uppercase font-mono font-black tracking-[0.2em] text-[10px] text-rose-800">Official Terms & Conditions</span>
          <p id="term-1">• Passenger agrees not to claim boyfriend attention span is too short during this voyage.</p>
          <p id="term-2">• In case of freezing temperatures, cuddling servers will automatically launch standby nodes.</p>
          <p id="term-3">• Non-negotiable: Hand holding is mandatory while transiting outdoors.</p>
          <p id="term-4">• Cancellations are strictly penalised with 50 apologize kisses upfront.</p>
        </div>

        {/* Decorative Ticket Circle Cutouts */}
        <div id="cutout-left" className="absolute bottom-[230px] -left-3.5 w-7 h-7 bg-[#fad0c4] rounded-full border border-white/30 z-10 shadow-inner" />
        <div id="cutout-right" className="absolute bottom-[230px] -right-3.5 w-7 h-7 bg-[#fad0c4] rounded-full border border-white/30 z-10 shadow-inner" />

        {/* Barcode representation */}
        <div id="ticket-barcode-section" className="bg-white/20 p-6 border-t border-dashed border-white/40 text-center flex flex-col items-center">
          <div id="barcode-bars" className="h-10 w-64 flex items-center justify-center gap-0.5 select-none pointer-events-none opacity-85">
            {/* Alternate funny line widths */}
            {[2,1,3,4,1,2,3,1,2,4,1,3,2,1,4,3,1,2,1,3,2,4,1,2,3,1,2].map((w, i) => (
              <div id={`bar-${i}`} key={i} className="bg-rose-950 h-full" style={{ width: `${w}px` }} />
            ))}
          </div>
          <span id="barcode-serial" className="text-[10px] font-mono tracking-[0.2em] mt-2 text-rose-900">* QUEEN_OF_MY_HEART_LOVE_3000 *</span>
        </div>
      </div>

      {/* Button controls */}
      <div id="ticket-actions" className="mt-4 flex flex-col sm:flex-row gap-3 items-center justify-center">
        <button
          id="copy-ticket-btn"
          onClick={copyToClipboard}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-display font-black text-sm rounded-2xl shadow-xl shadow-rose-300/30 transition-all duration-300 cursor-pointer hover:scale-105"
        >
          {copied ? (
            <>
              <Check size={16} id="copied-check" />
              <span>Copied details to clipboard! ✅</span>
            </>
          ) : (
            <>
              <Copy size={16} id="copy-clipboard-icon" />
              <span>Copy Summary to Send Boyfriend! 📱</span>
            </>
          )}
        </button>

        <button
          id="reset-proposal-btn"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/40 hover:bg-white/60 text-rose-955 font-display font-bold text-sm rounded-2xl border border-white/50 transition-all duration-300 cursor-pointer"
        >
          <span>Restart Proposal 🔄</span>
        </button>
      </div>

      {copied && (
        <motion.div
          id="copy-toast"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 text-white text-xs px-4 py-2.5 rounded-full shadow-xl z-50 font-medium"
        >
          📱 Copy paste this summary and text it to him immediately!
        </motion.div>
      )}
    </motion.div>
  );
}
