import React, { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Heart, Compass, Pizza, Stars, ArrowRight, Camera, Key, MessageCircleHeart, Mic, Square, Play, Pause, Trash2, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DateConfig, DateMood, ConfettiIntensity } from '../types';

interface PlanningScreenProps {
  onSubmit: (config: DateConfig) => void;
}

const MOODS: { id: DateMood; label: string; icon: any; desc: string; color: string }[] = [
  { id: 'fancy', label: 'Fancy Dress-up', icon: Stars, desc: "Gentleman suits & beautiful dresses. We're boujee tonight 💅", color: 'from-amber-400 to-orange-500' },
  { id: 'cozy', label: 'Cozy Couch Potato', icon: Pizza, desc: "Sweatpants, pizza, Netflix overlay & direct snuggle mode 🍕", color: 'from-emerald-400 to-teal-500' },
  { id: 'explore', label: 'Urban Explorer', icon: Compass, desc: "Arcades, cafe hopping, parks & getting beautifully lost 🗺️", color: 'from-blue-400 to-indigo-500' },
  { id: 'surprise', label: 'Surprise Me', icon: Sparkles, desc: "I trust you with the itinerary (No refunds or complaints) ⚡", color: 'from-fuchsia-400 to-rose-500' }
];

const FOODS = [
  { emoji: "🍣", label: "Sushi Feast" },
  { emoji: "🌮", label: "Taco Fiesta" },
  { emoji: "🍝", label: "Italian Pasta & Carbs" },
  { emoji: "🍲", label: "Warm Hotpot / Ramen" },
  { emoji: "🍔", label: "Decadent Burgers & Fried Food" },
  { emoji: "🥞", label: "Dessert & Boba Marathon" }
];

const CONFETTI_OPTIONS: { value: ConfettiIntensity; label: string; desc: string; emoji: string }[] = [
  { value: 'sprinkle', label: 'Sprinkle 🌸', desc: 'A gentle sprinkle. Highly elegant, sweet, and quiet.', emoji: '🌸' },
  { value: 'moderate', label: 'Moderate ✨', desc: 'Standard celebration! Just the sweet, continuous stream of falling stars and sparkles.', emoji: '✨' },
  { value: 'heavy', label: 'Heavy 🎉', desc: 'Extremely high festive spirit! Prepare to be showered continuously from left and right boundaries.', emoji: '🎉' },
  { value: 'nuclear', label: 'Nuclear 🌋', desc: 'NUCLEAR CONFETTI BOMB! Complete and total sensory overload screen-blocker!', emoji: '🌋' }
];

const PERKS = [
  { id: 'photo', label: "50+ aesthetic photos of you taken professionally by me", icon: Camera },
  { id: 'no-code', label: "Absolute ban on Javascript, React,/Tech talk for 24 hours", icon: Key },
  { id: 'bag', label: "I carry your purse/handbag no matter how tiny it is", icon: GiftIcon },
  { id: 'french-fries', label: "Unlimited tax-free snacking rights from my plate", icon: Heart },
  { id: 'door', label: "All door openings accompanied by a gentle royal bow", icon: Stars },
  { id: 'jokes', label: "I will laugh at 100% of your jokes (including the terrible ones)", icon: Sparkles }
];

function GiftIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8V22" />
      <path d="M19 12V20a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V12" />
      <path d="M12 8H7.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8Z" />
      <path d="M12 8h4.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8Z" />
    </svg>
  );
}

export default function PlanningScreen({ onSubmit }: PlanningScreenProps) {
  const [selectedMood, setSelectedMood] = useState<DateMood>('fancy');
  const [selectedFood, setSelectedFood] = useState(FOODS[0].label);
  const [confettiSliderVal, setConfettiSliderVal] = useState(1); // 0 = sprinkle, 1 = moderate, 2 = heavy, 3 = nuclear
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [selectedPerks, setSelectedPerks] = useState<string[]>(['photo']);
  const [customQuestion, setCustomQuestion] = useState("");
  const [customFoodActive, setCustomFoodActive] = useState(false);
  const [customFoodVal, setCustomFoodVal] = useState("");

  // Voice recording feature states
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | undefined>(undefined);
  const [recordingSeconds, setRecordingSeconds] = useState(5);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeAudio, setActiveAudio] = useState<HTMLAudioElement | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  useEffect(() => {
    // Launch celebratory confetti when they say yes and arrive here
    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    let skew = 1;

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    (function frame() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) return;

      const ticks = Math.min(200, timeLeft / 5);
      skew = Math.max(0.8, skew - 0.001);

      confetti({
        particleCount: 1,
        startVelocity: 0,
        ticks: ticks,
        origin: {
          x: Math.random(),
          y: (Math.random() * skew) - 0.2
        },
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffc0cb', '#ffe4e1']
      });

      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ffa500', '#ff69b4']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ffa500', '#ff69b4']
      });

      requestAnimationFrame(frame);
    }());
  }, []);

  const togglePerk = (perkId: string) => {
    setSelectedPerks((prev) =>
      prev.includes(perkId) ? prev.filter((id) => id !== perkId) : [...prev, perkId]
    );
  };

  // MediaRecorder handlers for voice note
  const startRecording = async () => {
    try {
      setPermissionError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const base64data = reader.result as string;
          setAudioUrl(base64data);
        };
        // Stop audio track cleanly
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setRecordingSeconds(5);
    } catch (err) {
      console.error("Failed to access microphone:", err);
      setPermissionError("Microphone permission denied! Please allow access to record voice note.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    setIsRecording(false);
  };

  // 5-second auto-stop timer
  useEffect(() => {
    let interval: any = null;
    if (isRecording && recordingSeconds > 0) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev <= 1) {
            stopRecording();
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording, recordingSeconds, mediaRecorder]);

  // Playback audio
  const togglePlayback = () => {
    if (!audioUrl) return;

    if (isPlaying && activeAudio) {
      activeAudio.pause();
      setIsPlaying(false);
    } else {
      if (activeAudio) {
        activeAudio.play();
        setIsPlaying(true);
      } else {
        const audio = new Audio(audioUrl);
        audio.play();
        setIsPlaying(true);
        setActiveAudio(audio);
        audio.onended = () => {
          setIsPlaying(false);
        };
      }
    }
  };

  const deleteAudio = () => {
    if (activeAudio) {
      activeAudio.pause();
    }
    setAudioUrl(undefined);
    setIsPlaying(false);
    setActiveAudio(null);
  };

  // Cleanup active audio on unmount
  useEffect(() => {
    return () => {
      if (activeAudio) {
        activeAudio.pause();
      }
    };
  }, [activeAudio]);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    if (!date) {
      // Set tomorrow as default if they didn't pick
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow.toISOString().split('T')[0]);
    }

    const finalFood = customFoodActive ? customFoodVal || "Love & Fresh Air" : selectedFood;

    onSubmit({
      mood: selectedMood,
      food: finalFood,
      date: date || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time,
      perks: selectedPerks,
      customQuestion,
      voiceMemoUrl: audioUrl,
      confettiIntensity: CONFETTI_OPTIONS[confettiSliderVal].value
    });
  };

  return (
    <motion.div
      id="planning-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="bg-white/20 backdrop-blur-xl rounded-[40px] p-6 sm:p-8 shadow-2xl border border-white/30 max-w-2xl w-full text-rose-950 select-none overflow-y-auto max-h-[90vh] custom-scrollbar font-sans bg-clip-padding"
    >
      {/* Title */}
      <div id="planning-header" className="text-center mb-6">
        <div id="celebration-badge" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/15 backdrop-blur-md text-emerald-800 rounded-full border border-emerald-500/30 text-xs font-bold mb-2 shadow-sm uppercase tracking-widest">
          <Sparkles size={14} className="animate-spin" /> Success: Target Acquired!
        </div>
        <h2 id="planning-title" className="font-display font-black text-2xl sm:text-3xl text-rose-900 tracking-tight">
          Configure Your Perfect Date 🛠️💖
        </h2>
        <p id="planning-sub" className="text-rose-800/80 text-xs mt-1 font-medium">
          Customize all parameters below. All specs guaranteed to be fulfilled.
        </p>
      </div>

      <form id="planning-form" onSubmit={handleNext} className="space-y-6">
        
        {/* Step 1: Mood */}
        <div id="planning-step-mood" className="space-y-2">
          <label id="mood-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 1: Choose Your Date Vibe
          </label>
          <div id="moods-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MOODS.map((m) => {
              const IconComp = m.icon;
              const isSelected = selectedMood === m.id;
              return (
                <button
                  id={`mood-btn-${m.id}`}
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMood(m.id)}
                  className={`relative flex items-start gap-4 p-4 rounded-3xl border text-left cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
                    isSelected
                      ? `border-white/60 bg-white/45 shadow-lg`
                      : 'border-white/10 bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <div id={`mood-icon-${m.id}`} className={`p-2.5 rounded-xl bg-gradient-to-br ${m.color} text-white shadow-md`}>
                    <IconComp size={18} />
                  </div>
                  <div>
                    <h3 id={`mood-title-${m.id}`} className="font-display font-bold text-sm text-rose-950 flex items-center gap-1.5">
                      {m.label}
                    </h3>
                    <p id={`mood-desc-${m.id}`} className="text-[11px] text-rose-900/80 mt-1 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Food Grid */}
        <div id="planning-step-food" className="space-y-2">
          <label id="food-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 2: Choose Culinary Sustenance
          </label>
          <div id="food-options-grid" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {FOODS.map((f) => {
              const isSelected = !customFoodActive && selectedFood === f.label;
              return (
                <button
                  id={`food-btn-${f.label.toLowerCase().replace(/\s+/g, '-')}`}
                  key={f.label}
                  type="button"
                  onClick={() => {
                    setCustomFoodActive(false);
                    setSelectedFood(f.label);
                  }}
                  className={`flex items-center gap-2.5 p-3.5 rounded-2xl border text-left text-xs font-bold cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-white/50 border-white/60 text-rose-900 shadow-md scale-[1.02]'
                      : 'bg-white/10 border-white/10 hover:bg-white/20 text-rose-900/90'
                  }`}
                >
                  <span className="text-xl">{f.emoji}</span>
                  <span className="leading-tight">{f.label}</span>
                </button>
              );
            })}
            
            {/* Custom Option */}
            <button
              id="food-btn-custom"
              type="button"
              onClick={() => setCustomFoodActive(true)}
              className={`flex items-center gap-2.5 p-3.5 rounded-2xl border text-left text-xs font-bold cursor-pointer transition-all duration-200 ${
                customFoodActive
                  ? 'bg-white/50 border-white/60 text-rose-900 shadow-md scale-[1.02]'
                  : 'bg-white/10 border-white/10 hover:bg-white/20 text-rose-900/90'
              }`}
            >
              <span className="text-xl">✨</span>
              <span>Something else...</span>
            </button>
          </div>

          {customFoodActive && (
            <motion.div
              id="custom-food-input-wrapper"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="pt-2"
            >
              <input
                id="custom-food-field"
                type="text"
                placeholder="Type your luxurious craving here... (e.g. Grandma's pancakes, fancy steak)"
                value={customFoodVal}
                onChange={(e) => setCustomFoodVal(e.target.value)}
                className="w-full bg-white/20 backdrop-blur-md border border-white/30 focus:border-white/60 focus:bg-white/35 outline-none rounded-2xl px-4 py-2.5 text-xs text-rose-950 placeholder-rose-900/40 transition-all font-semibold"
                required={customFoodActive}
              />
            </motion.div>
          )}
        </div>

        {/* Step 3: Date & Time Picker */}
        <div id="planning-step-schedule" className="space-y-2">
          <label id="schedule-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 3: Temporal Alignment (When?)
          </label>
          <div id="schedule-fields-row" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div id="date-field-group" className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-rose-700/60">
                <Calendar size={15} />
              </span>
              <input
                id="schedule-date-input"
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white/20 backdrop-blur-md border border-white/30 focus:border-white/60 focus:bg-white/40 outline-none rounded-2xl pl-10 pr-4 py-2.5 text-xs text-rose-950 transition-all font-bold"
              />
            </div>
            <div id="time-field-group" className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-rose-700/60">
                <Heart size={15} />
              </span>
              <input
                id="schedule-time-input"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-white/20 backdrop-blur-md border border-white/30 focus:border-white/60 focus:bg-white/40 outline-none rounded-2xl pl-10 pr-4 py-2.5 text-xs text-rose-950 transition-all font-bold"
              />
            </div>
          </div>
        </div>

        {/* Step 4: Add-On Perks */}
        <div id="planning-step-perks" className="space-y-2">
          <label id="perks-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 4: Select Included Premium Perks (All Free!)
          </label>
          <div id="perks-list-wrapper" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PERKS.map((p) => {
              const checked = selectedPerks.includes(p.id);
              const PerkIcon = p.icon;
              return (
                <button
                  id={`perk-checkbox-btn-${p.id}`}
                  key={p.id}
                  type="button"
                  onClick={() => togglePerk(p.id)}
                  className={`flex items-start gap-3.5 p-3.5 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    checked
                      ? 'border-white/60 bg-white/40 text-rose-955 shadow-sm'
                      : 'border-white/10 bg-white/10 text-rose-900/80 hover:bg-white/20'
                  }`}
                >
                  <div id={`perk-box-${p.id}`} className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                    checked ? 'bg-rose-600 border-rose-600 text-white' : 'border-rose-900/30 bg-transparent'
                  }`}>
                    {checked && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <div className="flex gap-1.5 items-start">
                    <span className="text-rose-500 mt-0.5"><PerkIcon size={13} /></span>
                    <span className="text-[11px] leading-tight font-medium">{p.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 5: Custom Demands */}
        <div id="planning-step-demands" className="space-y-3">
          <label id="demands-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 5: Special Commands / Demands (Optional)
          </label>
          
          <div id="demands-fields-container" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Text input column */}
            <div id="demands-text-col" className="space-y-1.5">
              <span className="block text-[11px] font-bold text-rose-900/60 font-mono">Option A: Type out instructions</span>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-rose-500/70">
                  <MessageCircleHeart size={15} />
                </span>
                <textarea
                  id="demands-textarea"
                  placeholder="e.g. 'Carry a single red rose', specify allergies, or write custom mandates..."
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  className="w-full bg-white/20 backdrop-blur-md border border-white/30 focus:border-white/60 focus:bg-white/45 outline-none rounded-2xl pl-10 pr-4 py-3 text-xs text-rose-955 placeholder-rose-900/40 transition-all font-bold h-[100px] resize-none"
                />
              </div>
            </div>

            {/* Voice Memo recording column */}
            <div id="demands-voice-col" className="space-y-1.5 flex flex-col justify-between">
              <span className="block text-[11px] font-bold text-rose-900/60 font-mono">Option B: Record a 5s voice note</span>
              
              <div id="voice-recorder-card" className="flex-1 bg-white/25 border border-white/40 rounded-2xl p-4 flex flex-col justify-center items-center min-h-[100px] relative overflow-hidden shadow-inner">
                
                {/* 1. STATE: Idle */}
                {!isRecording && !audioUrl && (
                  <motion.button
                    id="trigger-speak-btn"
                    type="button"
                    onClick={startRecording}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex flex-col items-center justify-center gap-1.5 text-rose-900 group cursor-pointer w-full py-1"
                  >
                    <div className="p-3 bg-rose-500 text-white rounded-full group-hover:bg-rose-600 transition-colors shadow-md relative">
                      <Mic size={18} />
                      <span className="absolute inset-0 bg-rose-500 rounded-full animate-ping opacity-25 scale-110 pointer-events-none group-hover:scale-125 transition-all"></span>
                    </div>
                    <span className="text-xs font-bold mt-1">Record Live Voice Memo</span>
                    <span className="text-[10px] text-rose-800/60 font-medium">Auto-stops after 5 seconds</span>
                  </motion.button>
                )}

                {/* 2. STATE: Recording Active */}
                {isRecording && (
                  <div id="recording-active-view" className="flex flex-col items-center justify-center w-full gap-2">
                    {/* Pulsing visual waveforms to give delightful record interaction */}
                    <div className="flex gap-1.5 items-center justify-center h-5">
                      {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((idx) => (
                        <motion.div
                          key={idx}
                          className="bg-rose-600 w-1 rounded-full"
                          animate={{ height: ['4px', '20px', '4px'] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            delay: idx * 0.08,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-pulse shrink-0"></span>
                      <span className="text-xs font-bold text-rose-950 font-mono">Recording: 0:0{recordingSeconds}s</span>
                    </div>

                    <button
                      id="stop-record-btn"
                      type="button"
                      onClick={stopRecording}
                      className="px-4 py-1.5 bg-rose-200 hover:bg-rose-300 text-rose-900 text-[10px] font-black tracking-widest uppercase rounded-xl border border-rose-305 flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Square size={10} fill="currentColor" /> Lock In Early
                    </button>
                  </div>
                )}

                {/* 3. STATE: Recorded Audio ready to play */}
                {audioUrl && !isRecording && (
                  <div id="recorded-audio-view" className="flex flex-col items-center justify-center w-full gap-2.5">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full uppercase tracking-wider scale-95 flex items-center gap-1">
                      👑 Voice note locked in!
                    </span>

                    {/* Compact Interactive waveform showing playback state */}
                    <div className="flex gap-1.5 items-center justify-center h-4 opacity-80 mt-1">
                      {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((idx) => (
                        <div
                          key={idx}
                          className={`bg-rose-700 w-1 rounded-full transition-all ${
                            isPlaying ? 'animate-pulse h-4 bg-rose-500' : 'h-1.5 bg-rose-900/40'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex gap-2 items-center w-full justify-center px-4">
                      {/* Playback trigger */}
                      <button
                        id="play-voice-btn"
                        type="button"
                        onClick={togglePlayback}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-black rounded-xl cursor-pointer shadow-sm transition-all"
                      >
                        {isPlaying ? (
                          <>
                            <Pause size={12} fill="currentColor" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play size={12} fill="currentColor" />
                            <span>Listen Note</span>
                          </>
                        )}
                      </button>

                      {/* Trash/Discard */}
                      <button
                        id="trash-voice-btn"
                        type="button"
                        onClick={deleteAudio}
                        title="Delete voice note"
                        className="p-1.5 bg-white/40 hover:bg-rose-100 text-rose-900 hover:text-rose-600 rounded-xl border border-white/50 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                  </div>
                )}

              </div>
            </div>

          </div>

          {/* Micro errors reporting */}
          {permissionError && (
            <div id="permissions-error-alert" className="text-[11px] font-bold text-rose-500 mt-1 flex items-center gap-1.5 bg-rose-50 border border-rose-100 p-2 rounded-xl">
              <span className="text-rose-600">⚠️</span> {permissionError}
            </div>
          )}
        </div>

        {/* Step 6: Confetti Intensity */}
        <div id="planning-step-confetti" className="space-y-3 bg-white/10 p-4 rounded-3xl border border-white/20 mt-4">
          <label id="confetti-intensity-title-label" className="block text-xs font-mono font-bold tracking-[0.15em] text-rose-900/80 uppercase">
            Step 6: Confetti Launch Level 🎇
          </label>
          <p id="confetti-intensity-desc-p" className="text-[10px] text-rose-800/70 font-bold -mt-0.5 leading-relaxed">
            Adjust how aggressively the celebratory confetti should explode on the screen when viewing the finalized ticket.
          </p>

          <div id="intensity-controller-main" className="space-y-3.5 mt-2">
            <div className="relative flex items-center px-1">
              <input
                id="confetti-intensity-range-slider"
                type="range"
                min="0"
                max="3"
                value={confettiSliderVal}
                onChange={(e) => setConfettiSliderVal(Number(e.target.value))}
                className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer accent-rose-600 focus:outline-none"
              />
            </div>

            {/* Scale buttons and labels */}
            <div id="slider-labels-grid" className="grid grid-cols-4 gap-1 text-center font-mono">
              {CONFETTI_OPTIONS.map((opt, index) => (
                <button
                  id={`slider-btn-choice-${index}`}
                  key={opt.value}
                  type="button"
                  onClick={() => setConfettiSliderVal(index)}
                  className={`text-[9px] font-bold transition-all flex flex-col items-center justify-center p-1 rounded-xl cursor-pointer ${
                    confettiSliderVal === index ? 'text-rose-750 bg-white/35 scale-[1.03] outline-none shadow-sm' : 'text-rose-900/40 hover:text-rose-800 hover:bg-white/10'
                  }`}
                >
                  <span className="text-base select-none">{opt.emoji}</span>
                  <span className="leading-tight mt-0.5">{opt.label}</span>
                </button>
              ))}
            </div>

            {/* Explanation card */}
            <div id="slider-details-bubble" className="bg-white/35 border border-white/50 rounded-2xl p-2.5 text-center transition-all duration-300 shadow-inner">
              <span id="slider-selected-label" className="inline-block text-[9px] font-bold tracking-widest text-rose-805 uppercase font-mono">
                Launch Protocol: {CONFETTI_OPTIONS[confettiSliderVal].label}
              </span>
              <p id="slider-selected-desc" className="text-xs font-bold text-rose-955 mt-1 leading-snug">
                "{CONFETTI_OPTIONS[confettiSliderVal].desc}"
              </p>
            </div>
          </div>
        </div>

        {/* Confirm Submit */}
        <div id="submit-wrapper" className="pt-2 text-center">
          <button
            id="planning-submit-btn"
            type="submit"
            className="inline-flex items-center gap-2 px-10 py-3.5 bg-rose-600 text-white font-display font-black rounded-2xl shadow-xl shadow-rose-300/30 transition-all duration-300 hover:scale-105 active:scale-[0.98] cursor-pointer"
          >
            <span>Lock In Date Tickets!</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </form>
    </motion.div>
  );
}
