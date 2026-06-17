import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Volume2, Sparkles, Moon, Sun, ArrowRight, ShieldCheck, Download, Music } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Child {
  id: string;
  name: string;
  age: number;
  avatar: string;
  color: string;
}

interface DesignAProps {
  childrenProfiles: Child[];
  activeChildId: string;
  onSelectChild: (id: string) => void;
}

export default function DesignA_DreamCradle({
  childrenProfiles,
  activeChildId,
  onSelectChild,
}: DesignAProps) {
  const [step, setStep] = useState<"setup" | "generating" | "playing">("setup");
  const [selectedTheme, setSelectedTheme] = useState("Mystic Forest");
  const [duration, setDuration] = useState(30);
  const [sleepTransition, setSleepTransition] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(25);
  const [isDimmed, setIsDimmed] = useState(false);
  const [narratorVol, setNarratorVol] = useState(80);
  const [musicVol, setMusicVol] = useState(50);
  const [offlineCached, setOfflineCached] = useState<string[]>(["Mystic Forest", "Slumbering Whale"]);

  const activeChild = childrenProfiles.find(c => c.id === activeChildId) || childrenProfiles[0];

  // Simulated story text
  const storyLines = [
    "Deep in the heart of the whisperwood forest, the ancient oak trees began to nod their heavy branches under a velvet night sky...",
    "The little glow-worm, Barnaby, turned his yellow light down to a soft, golden simmer, matching the calm rhythm of the breeze...",
    "A gentle stream hummed an ancient lullaby as it slid past the smooth, round river stones, whispering that all was safe...",
    "With a final, warm yawn, the forest wrapped itself in a cozy blanket of quiet stars, ready for a deep and peaceful rest."
  ];
  const [currentLineIdx, setCurrentLineIdx] = useState(0);

  // Auto-advance story simulator
  useEffect(() => {
    if (step === "playing" && isPlaying) {
      const interval = setInterval(() => {
        setCurrentLineIdx((prev) => (prev + 1) % storyLines.length);
        setProgress((prev) => Math.min(prev + 10, 100));
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [step, isPlaying]);

  // Simulate generation transition
  const handleStart = () => {
    setStep("generating");
    setTimeout(() => {
      setStep("playing");
      setCurrentLineIdx(0);
      setProgress(5);
    }, 3000);
  };

  const themes = [
    { name: "Mystic Forest", icon: "🌲", desc: "A soft, rustling woodland adventure with friendly foxes.", accent: "from-emerald-990 to-teal-950" },
    { name: "Counting Stars", icon: "🌌", desc: "A quiet space sail aboard a cloud-like cosmic ship.", accent: "from-slate-900 to-indigo-950" },
    { name: "Slumbering Whale", icon: "🐳", desc: "A gentle underwater drift through glowing choral beds.", accent: "from-blue-950 to-cyan-950" },
    { name: "Windy Meadow", icon: "🌾", desc: "A cozy grass-bed blanketed under glowing dandelions.", accent: "from-amber-950to-orange-950" }
  ];

  return (
    <div className={`w-full max-w-md mx-auto aspect-video min-h-[640px] rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative flex flex-col transition-all duration-1000 ${isDimmed ? 'bg-[#020207] text-white/20' : 'bg-[#080916] text-[#e2e8f0]'}`} id="design-a-container">
      {/* Dimmed Absolute Overlay */}
      {isDimmed && (
        <div 
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 transition-opacity duration-1000 cursor-pointer"
          onClick={() => setIsDimmed(false)}
          id="dimmed-overlay"
        >
          <motion.div 
            animate={{ scale: [1, 1.15, 1] }} 
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-48 h-48 rounded-full bg-indigo-500/5 border border-indigo-400/20 flex flex-col items-center justify-center text-center p-4 relative"
            id="breathing-pulse-screen"
          >
            {/* Soft inner glow */}
            <div className="absolute inset-4 rounded-full bg-yellow-100/5 blur-xl animate-pulse" />
            <Moon className="w-8 h-8 text-amber-100 animate-pulse mb-2 z-10" />
            <p className="text-xs font-fredoka text-amber-200/50 uppercase tracking-widest z-10">Breathe In...</p>
            <p className="text-[10px] text-white/30 mt-1 mt-2 font-mono z-10">Tap screen to restore UI</p>
          </motion.div>
          <p className="text-xs text-white/30 absolute bottom-12 font-mono italic">Sleep Transition Active (99% Dimmed)</p>
        </div>
      )}

      {/* Top Header */}
      <div className="p-5 flex items-center justify-between border-b border-white/5 bg-white/[0.01] relative z-10">
        <div className="flex items-center gap-2">
          <Moon className="w-5 h-5 text-[#ffdf9e]" />
          <span className="font-serif italic font-bold tracking-wide text-lg text-amber-100">Dream Cradle</span>
        </div>
        
        {/* Simple Profile Pill Switcher */}
        <div className="flex items-center gap-1.5 bg-black/40 px-2 py-1 rounded-full border border-white/5">
          {childrenProfiles.map((p) => {
            const isSelected = p.id === activeChildId;
            return (
              <button
                key={p.id}
                onClick={() => onSelectChild(p.id)}
                className={`text-xs px-2.5 py-1 rounded-full transition-all duration-350 cursor-pointer ${isSelected ? "bg-amber-100/15 text-amber-100 font-medium shadow-sm" : "text-slate-400 font-normal hover:text-slate-200"}`}
                id={`child-pill-${p.id}`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: SETUP SCREEN */}
        {step === "setup" && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 p-6 flex flex-col justify-between overflow-y-auto"
            id="setup-screen"
          >
            <div>
              {/* Cozy Welcoming */}
              <div className="mb-5 text-center">
                <p className="text-xs font-mono text-amber-200/50 uppercase tracking-wider">Tonight's Storyteller</p>
                <h3 className="text-xl font-serif font-bold text-amber-100 mt-1">
                  Whispering dreams for <span className="underline decoration-amber-300 decoration-wavy underline-offset-4">{activeChild?.name}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Select a theme world below. Our safe AI will generate a fresh, non-stimulating tale right now.
                </p>
              </div>

              {/* Theme Choices */}
              <div className="grid grid-cols-2 gap-3 mb-6" id="theme-grid">
                {themes.map((th) => {
                  const isSel = selectedTheme === th.name;
                  const isCached = offlineCached.includes(th.name);
                  return (
                    <button
                      key={th.name}
                      onClick={() => setSelectedTheme(th.name)}
                      className={`p-4 rounded-2xl flex flex-col items-start transition-all duration-300 relative text-left select-none border cursor-pointer ${
                        isSel 
                          ? "bg-indigo-950/45 border-[#ffdf9e] shadow-[0_0_15px_rgba(255,223,158,0.1)] scale-[1.02]" 
                          : "bg-white/[0.02] border-white/5 hover:bg-white/[0.05]"
                      }`}
                      id={`theme-btn-${th.name.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <div className="flex justify-between w-full items-start">
                        <span className="text-2xl mb-2">{th.icon}</span>
                        {isCached && (
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/20 font-mono flex items-center gap-0.5" title="Cached for offline sleep use">
                            <Download className="w-2.5 h-2.5" /> Offline
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-semibold text-white tracking-wide">{th.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 leading-normal line-clamp-2">{th.desc}</p>
                    </button>
                  );
                })}
              </div>

              {/* Minimal Config Tray */}
              <div className="space-y-4 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                {/* Duration Slider */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Cozy Story Length</span>
                    <span className="font-semibold text-amber-200">{duration} minutes</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="60"
                    step="15"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#ffdf9e]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>15m (Quick)</span>
                    <span>30m</span>
                    <span>45m</span>
                    <span>60m (Sleep Deep)</span>
                  </div>
                </div>

                {/* Transition toggle */}
                <div onClick={() => setSleepTransition(!sleepTransition)} className="flex items-center justify-between cursor-pointer py-1">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-amber-200" /> Auto Sleep Transition
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5">Dims screen totally and starts breath pulse after 3 mins</span>
                  </div>
                  <div className={`w-8 h-4 rounded-full p-0.5 transition-colors duration-300 ${sleepTransition ? 'bg-amber-100/30' : 'bg-slate-700'}`}>
                    <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${sleepTransition ? 'translate-x-4 bg-amber-100' : 'translate-x-0'}`} />
                  </div>
                </div>
              </div>
            </div>

            {/* Launch Action */}
            <div className="mt-5">
              <button
                onClick={handleStart}
                className="w-full bg-[#ffdf9e] hover:bg-amber-200 text-indigo-950 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all font-serif italic text-base cursor-pointer shadow-lg shadow-amber-300/10 active:scale-[0.98]"
                id="btn-dream-cradle-begin"
              >
                <Sparkles className="w-4 h-4" />
                Begin Timed Cradle Dream
              </button>
              <div className="flex justify-center items-center gap-1.5 mt-2 text-[10px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero stimulating visuals, child-safe content filter verified</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: GENERATING SCREEN */}
        {step === "generating" && (
          <motion.div
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center"
            id="generating-screen"
          >
            {/* Cosmic Dream Spinner */}
            <div className="relative w-28 h-28 mb-6 flex items-center justify-center" id="spinning-particles">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-amber-200/20"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-white/5 border-t-amber-100/40"
              />
              <motion.div 
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }} 
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-indigo-500/15 flex items-center justify-center"
              >
                <Sparkles className="w-6 h-6 text-amber-100" />
              </motion.div>
            </div>

            <h3 className="text-lg font-serif font-semibold text-amber-100 animate-pulse">Weaving Bedtime Story...</h3>
            <p className="text-xs text-slate-400 max-w-xs mt-2">
              Combining calming voice registers, smooth music layers, and soft sleep transitions of and for <span className="text-amber-200">{activeChild.name}</span>.
            </p>

            <div className="w-40 bg-white/5 h-1 rounded-full overflow-hidden mt-6 mx-auto">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.8, ease: "easeInOut" }}
                className="bg-amber-100 h-full"
              />
            </div>
          </motion.div>
        )}

        {/* STEP 3: PLAYING SCREEN */}
        {step === "playing" && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 p-6 flex flex-col justify-between overflow-y-auto"
            id="playback-screen"
          >
            {/* Top Waveform / Pulse area */}
            <div className="flex flex-col items-center py-2 text-center">
              <span className="text-2xl mb-1">🌲</span>
              <p className="text-[10px] uppercase font-mono text-amber-200/60 tracking-wider">Now Floating in Cradle</p>
              <h4 className="text-sm font-serif font-bold text-white mt-0.5">{selectedTheme} for {activeChild.name}</h4>
              
              {/* Pulsing Sleep Ring */}
              <div className="w-32 h-32 my-4 rounded-full flex items-center justify-center relative bg-indigo-950/20 border border-white/5">
                {/* Slow pulse outline */}
                <span className="absolute inset-1 rounded-full bg-indigo-500/5 blur animate-pulse" />
                <motion.div 
                  animate={{ scale: isPlaying ? [1, 1.12, 1] : 1 }} 
                  transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                  className="w-24 h-24 rounded-full bg-[#16172f] border border-amber-200/10 flex flex-col items-center justify-center text-center p-3"
                  id="breather-ring"
                >
                  <Moon className="w-5 h-5 text-amber-100/60 mb-1" />
                  <span className="text-[9px] font-fredoka text-amber-200/50 uppercase tracking-widest">{isPlaying ? "Pacing Sleep" : "Paused"}</span>
                  <span className="text-[8px] text-slate-500 mt-1 font-mono">Timer: {duration - Math.floor(progress / 3)}m</span>
                </motion.div>
              </div>
            </div>

            {/* Dynamic Sync Narrator box */}
            <div className="bg-black/25 rounded-2xl p-4 border border-white/5 my-2">
              <p className="text-xs text-slate-400 font-mono mb-1.5 flex items-center gap-1">
                <Music className="w-3 h-3 text-amber-200" /> Soft Read-Along Whispers:
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentLineIdx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-xs leading-relaxed text-slate-200 font-serif italic text-center p-1"
                >
                  "{storyLines[currentLineIdx]}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Volume Mixer Deck */}
            <div className="bg-white/[0.01] rounded-2xl p-3 border border-white/5 space-y-2 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>🗣️ Narrator Whisper</span>
                    <span>{narratorVol}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={narratorVol}
                    onChange={(e) => setNarratorVol(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-amber-100"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>🎵 Ambient Lullaby</span>
                    <span>{musicVol}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={musicVol}
                    onChange={(e) => setMusicVol(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-amber-100"
                  />
                </div>
              </div>
            </div>

            {/* Player Controls */}
            <div className="mt-4 flex items-center justify-between">
              <button 
                onClick={() => { setStep("setup"); setIsDimmed(false); }}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition cursor-pointer"
                id="cradle-back-setup"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Back
              </button>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-[#ffdf9e] hover:bg-amber-200 text-indigo-950 flex items-center justify-center transition active:scale-[0.95] cursor-pointer"
                  id={`cradle-play-toggle-${isPlaying ? "pause" : "play"}`}
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-indigo-950" /> : <Play className="w-5 h-5 fill-indigo-950 ml-0.5" />}
                </button>
              </div>

              <button
                onClick={() => setIsDimmed(true)}
                className="bg-indigo-950/40 border border-indigo-400/20 text-xs text-amber-200/80 px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-indigo-900/40 transition cursor-pointer"
                id="btn-cradle-dim-manual"
              >
                <Moon className="w-3.5 h-3.5" /> Sleep Mode
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Outer Info Footer */}
      <div className="px-5 py-3 border-t border-white/5 bg-white/[0.005] flex items-center justify-between text-[10px] text-slate-500 font-mono">
        <span>Concept A: Cozy Cradle</span>
        <span>Aesthetic: Sleepy Indigo</span>
        <span>P0: Pure Simplicity</span>
      </div>
    </div>
  );
}
