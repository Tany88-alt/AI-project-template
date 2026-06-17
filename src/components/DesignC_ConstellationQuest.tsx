import React, { useState, useEffect, useRef } from "react";
import { 
  Play, Pause, RotateCcw, Star, Sparkles, Moon, Sun, ArrowRight, Award, 
  Mic, Volume2, Shield, Flame, CheckCircle2, Clock, VolumeX, EyeOff, Heart, HelpCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChildProfile, BedtimeStory } from "../types";
import { 
  playAmbientBackground, 
  stopAmbientBackground, 
  setAmbientVolume, 
  speakNarrator, 
  stopSpeaking,
  playPeacefulBell
} from "../utils/audio";

interface DesignCProps {
  activeProfile: ChildProfile;
  favoriteStories: BedtimeStory[];
  onAddFavorite: (story: BedtimeStory) => void;
  onRemoveFavorite: (id: string) => void;
  onEarnStars: (count: number) => void;
  onIncrementStreak: () => void;
  onChangeProfile: (id: string) => void;
  onAddSleepMinutes: (mins: number) => void;
  onCompleteDay: (day: string) => void;
  onUnlockNewConstellationStar: () => void;
  selectedStoryToPlay?: BedtimeStory | null;
  onStoryFinishedPlaying?: () => void;
}

type VerificationMode = "manual" | "voice" | "pacing";

export default function DesignC_ConstellationQuest({
  activeProfile,
  favoriteStories,
  onAddFavorite,
  onRemoveFavorite,
  onEarnStars,
  onIncrementStreak,
  onChangeProfile,
  onAddSleepMinutes,
  onCompleteDay,
  onUnlockNewConstellationStar,
  selectedStoryToPlay,
  onStoryFinishedPlaying,
}: DesignCProps) {
  const [step, setStep] = useState<"map" | "wish" | "launching" | "sleeping">("map");
  const [verificationMode, setVerificationMode] = useState<VerificationMode>("pacing");
  
  // Bedtime routine nodes
  const [toothBrushed, setToothBrushed] = useState(false);
  const [pjOn, setPjOn] = useState(false);

  // Audio pacing timers (simulated)
  const [brushingSeconds, setBrushingSeconds] = useState(60); // 1-minute timer for mockup
  const [brushingPlaying, setBrushingPlaying] = useState(false);
  const [pjSeconds, setPjSeconds] = useState(60);
  const [pjPlaying, setPjPlaying] = useState(false);

  // Voice recognition simulations
  const [isListeningForTeeth, setIsListeningForTeeth] = useState(false);
  const [isListeningForPj, setIsListeningForPj] = useState(false);

  // Companion selection
  const [selectedGuardian, setSelectedGuardian] = useState("Cosmic Bunny");
  const [childWishInput, setChildWishInput] = useState("A sleepy golden dragon who eats marshmallows");

  // Story Loading & Active Screen States
  const [activeStory, setActiveStory] = useState<BedtimeStory | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [narratorPlaying, setNarratorPlaying] = useState(false);
  const [highlightedWordIndex, setHighlightedWordIndex] = useState(-1);

  // Sound Synth Controls
  const [ambientSoundType, setAmbientSoundType] = useState<"soft-drone" | "space-lullaby" | "delta-waves" | "none">("space-lullaby");
  const [ambientVolume, setAmbientVolumeState] = useState(0.5);
  const [narratorSpeed, setNarratorSpeed] = useState(0.65);
  const [narratorPitch, setNarratorPitch] = useState(0.85);

  // Zero-Stimulation Zero-Light Dimmer Overlay
  const [dimmerLevel, setDimmerLevel] = useState(0); // 0 to 99 range
  const [breathingPhase, setBreathingPhase] = useState<"In" | "Hold" | "Out">("In");

  const guardians = [
    { name: "Cosmic Bunny", emoji: "🐰", superpower: "Soft, silent cloud-jumps" },
    { name: "Snoozy Sloth", emoji: "🦥", superpower: "Deep breathing master" },
    { name: "Space Whale", emoji: "🐋", superpower: "Deep wave ocean songster" }
  ];

  // Intercept Favorite play trigger
  useEffect(() => {
    if (selectedStoryToPlay) {
      setActiveStory(selectedStoryToPlay);
      setStep("sleeping");
      setToothBrushed(true);
      setPjOn(true);
      if (onStoryFinishedPlaying) {
        onStoryFinishedPlaying();
      }
    }
  }, [selectedStoryToPlay]);

  // Brushing Timer Controller
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (brushingPlaying && brushingSeconds > 0) {
      interval = setInterval(() => {
        setBrushingSeconds(s => {
          if (s <= 1) {
            setToothBrushed(true);
            setBrushingPlaying(false);
            playPeacefulBell(440, 0.15);
            return 0;
          }
          // Tick sound
          try { playPeacefulBell(880, 0.02); } catch (e){}
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [brushingPlaying, brushingSeconds]);

  // PJ Timer Controller
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (pjPlaying && pjSeconds > 0) {
      interval = setInterval(() => {
        setPjSeconds(s => {
          if (s <= 1) {
            setPjOn(true);
            setPjPlaying(false);
            playPeacefulBell(554.37, 0.15);
            return 0;
          }
          try { playPeacefulBell(659.25, 0.02); } catch (e){}
          return s - 1;
        });
      }, 1050);
    }
    return () => clearInterval(interval);
  }, [pjPlaying, pjSeconds]);

  // Active Sleep Transition Breathing animation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === "sleeping") {
      const runBreath = () => {
        setBreathingPhase("In");
        timer = setTimeout(() => {
          setBreathingPhase("Hold");
          timer = setTimeout(() => {
            setBreathingPhase("Out");
            timer = setTimeout(runBreath, 4000);
          }, 3000);
        }, 4000);
      };
      runBreath();
    }
    return () => clearTimeout(timer);
  }, [step]);

  // Sync ambient sound selection with our audio synthesizers
  useEffect(() => {
    if (step === "sleeping" && !isGenerating) {
      playAmbientBackground(ambientSoundType, ambientVolume);
    } else {
      stopAmbientBackground();
    }
    return () => {
      stopAmbientBackground();
    };
  }, [step, ambientSoundType, isGenerating]);

  // Voice recognition simulation trigger
  const handleVoiceTrigger = (task: "teeth" | "pj") => {
    playPeacefulBell(330, 0.1);
    if (task === "teeth") {
      setIsListeningForTeeth(true);
      setTimeout(() => {
        setIsListeningForTeeth(false);
        setToothBrushed(true);
        playPeacefulBell(880, 0.2);
      }, 2000);
    } else {
      setIsListeningForPj(true);
      setTimeout(() => {
        setIsListeningForPj(false);
        setPjOn(true);
        playPeacefulBell(880, 0.2);
      }, 2000);
    }
  };

  // Launch story generation via full-stack /api/generate-story
  const handleGenerateStory = async () => {
    setIsGenerating(true);
    setStep("launching");
    setGenerationError(null);

    try {
      const response = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childName: activeProfile.name,
          childAge: activeProfile.age,
          guardian: selectedGuardian,
          sleepWish: childWishInput,
        }),
      });

      if (!response.ok) {
        throw new Error("Trouble connecting to the dream space. Replaying a classic.");
      }

      const storyData: BedtimeStory = await response.json();
      setActiveStory(storyData);
      setStep("sleeping");

      // Set star scores & sleep stats
      onEarnStars(2.5); // earn constellation star points
      onIncrementStreak(); // increase consecutive streaks
      onAddSleepMinutes(10); // completed minutes
      
      const todayString = new Date().toLocaleDateString(undefined, { weekday: 'short' }); // e.g: "Wed"
      onCompleteDay(todayString);
      onUnlockNewConstellationStar();

    } catch (err: any) {
      console.warn("API Error. Activating local sleep fallback.", err);
      // Fallback story card
      const fallbackStory: BedtimeStory = {
        id: "offline_" + Date.now().toString(),
        title: `${activeProfile.name}'s Silent Marshmallow Expedition`,
        guardian: selectedGuardian,
        wish: childWishInput,
        createdAt: new Date().toLocaleDateString(),
        pacingSeconds: 120,
        text: `Once upon a time, deep in the velvet night sky, the cozy marshmallow spacecraft landed. \n\n[Breathe in slowly... hold... breathe out...]\n\nThe clouds felt like soft spun pillows under ${activeProfile.name}'s little sleepy toes. ${selectedGuardian} wrapped them in a warm, starlit blanket. \n\n[Breathe in slowly... hold... breathe out...]\n\nWith every tiny breath, the starlight grew softer and dimmer. Heaviness flowed over your eyes. Sleepy, cozy sleep had finally arrived.`
      };
      setActiveStory(fallbackStory);
      setStep("sleeping");
    } finally {
      setIsGenerating(false);
    }
  };

  // Speaks aloud the story narrative calmly
  const handleToggleNarrator = () => {
    if (!activeStory) return;

    if (narratorPlaying) {
      stopSpeaking();
      setNarratorPlaying(false);
      setHighlightedWordIndex(-1);
    } else {
      setNarratorPlaying(true);
      speakNarrator(
        activeStory.text,
        narratorSpeed,
        narratorPitch,
        ambientVolume,
        (charIndex) => {
          // Highlight current visual word approximating position
          setHighlightedWordIndex(Math.floor(charIndex / 8));
        },
        () => {
          setNarratorPlaying(false);
          setHighlightedWordIndex(-1);
        }
      );
    }
  };

  const handleResetQuest = () => {
    stopSpeaking();
    stopAmbientBackground();
    setStep("map");
    setToothBrushed(false);
    setPjOn(false);
    setBrushingSeconds(60);
    setPjSeconds(60);
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Highlights favorite status
  const isFavorite = favoriteStories.some(st => st.wish === activeStory?.wish || st.id === activeStory?.id);

  return (
    <div 
      className="w-full max-w-md mx-auto aspect-video min-h-[640px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#060a1d] text-[#e2e8f0] flex flex-col relative font-fredoka uppercase-none" 
      id="design-c-container"
    >
      {/* Zero Stimulation Night Dimmer overlay */}
      {dimmerLevel > 0 && (
        <div 
          className="absolute inset-0 bg-black pointer-events-none transition-opacity z-50"
          style={{ opacity: dimmerLevel / 100 }}
          id="zero- stimulation-curtain"
        />
      )}

      {/* Header Panel */}
      <div className="px-5 py-3 border-b border-indigo-950/80 bg-slate-950/30 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-300 animate-pulse" />
          <div>
            <h2 className="text-xs font-extrabold tracking-wide text-white">Constellation Quest</h2>
            <p className="text-[9px] text-[#ffdf9e] font-mono leading-none">No-Touch Child Safe Sandbox</p>
          </div>
        </div>

        {/* Dynamic score counters */}
        <div className="flex items-center gap-1.5 bg-indigo-950/60 px-2.5 py-1 rounded-full border border-indigo-400/20">
          <Star className="w-3 h-3 text-amber-300 fill-amber-300 animate-pulse" />
          <span className="text-[10px] font-black font-mono text-white">{activeProfile.starPoints} Stars</span>
        </div>
      </div>

      {/* Main active sequence slider */}
      <div className="flex-1 flex flex-col relative overflow-hidden z-25">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: ROUTINE QUEST MAP */}
          {step === "map" && (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 p-4 flex flex-col justify-between overflow-y-auto"
              id="quest-map-screen"
            >
              <div>
                {/* No-Touch Screen-Lock / Verification Selector */}
                <div className="bg-slate-950/60 p-2 rounded-xl border border-indigo-500/15 mb-3">
                  <span className="text-[8px] font-mono text-[#ffdf9e] block mb-1.5 text-center uppercase tracking-wider font-bold">
                    🛡️ Child-Safe Routine Lock: Choose Verification Mode
                  </span>
                  
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => {
                        setVerificationMode("pacing");
                        setToothBrushed(false);
                        setPjOn(false);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-bold flex flex-col items-center justify-center transition cursor-pointer select-none ${
                        verificationMode === "pacing"
                          ? "bg-amber-300 text-indigo-950 font-black shadow-md border-amber-400"
                          : "text-indigo-200 bg-white/[0.02] hover:bg-white/[0.06] border border-white/5"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 mb-0.5" />
                      <span>Auto Pacing</span>
                    </button>

                    <button
                      onClick={() => {
                        setVerificationMode("voice");
                        setToothBrushed(false);
                        setPjOn(false);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-bold flex flex-col items-center justify-center transition cursor-pointer select-none ${
                        verificationMode === "voice"
                          ? "bg-indigo-600 text-white font-black shadow-md"
                          : "text-indigo-200 bg-white/[0.02] hover:bg-white/[0.06] border border-white/5"
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5 mb-0.5" />
                      <span>AI Voice Ask</span>
                    </button>

                    <button
                      onClick={() => {
                        setVerificationMode("manual");
                        setToothBrushed(false);
                        setPjOn(false);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-bold flex flex-col items-center justify-center transition cursor-pointer select-none ${
                        verificationMode === "manual"
                          ? "bg-slate-800 text-slate-200 border border-white/10 font-bold"
                          : "text-indigo-200 bg-white/[0.02] hover:bg-white/[0.06] border border-white/5"
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5 mb-0.5" />
                      <span>Parent Tap</span>
                    </button>
                  </div>
                </div>

                {/* Vertical routine quest nodes */}
                <div className="space-y-3 relative pb-2">
                  {/* Glowing vertical connector line */}
                  <div className="absolute left-[24px] top-6 bottom-6 w-1 bg-gradient-to-b from-teal-400 via-indigo-600 to-[#101225]" />

                  {/* NODE 1: Clean Teeth */}
                  <div className="flex items-start gap-3 relative z-10 p-2.5 rounded-xl bg-black/25 border border-white/[0.02]">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all shrink-0 ${
                      toothBrushed ? 'bg-emerald-950/40 border-teal-400 scale-105' : 'bg-slate-950 border-indigo-900'
                    }`}>
                      {toothBrushed ? <CheckCircle2 className="w-6 h-6 text-teal-400" /> : <span className="text-xl">🪥</span>}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-xs font-bold leading-tight ${toothBrushed ? 'text-teal-300 line-through' : 'text-slate-100'}`}>
                        1. Brush Sleepy Teeth ({activeProfile.name})
                      </h4>
                      
                      {verificationMode === "manual" && (
                        <div className="mt-1.5 flex items-center justify-end">
                          <button
                            onClick={() => { setToothBrushed(!toothBrushed); playPeacefulBell(440, 0.1); }}
                            className="bg-indigo-950 text-indigo-200 text-[8.5px] font-bold px-3 py-1 border border-indigo-500/20 rounded hover:bg-indigo-900 cursor-pointer"
                          >
                            {toothBrushed ? "Reset Target" : "Confirm Clean ✓"}
                          </button>
                        </div>
                      )}

                      {verificationMode === "voice" && (
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-[8px] text-zinc-400">Listens for "Shiny!" bubble</span>
                          <button
                            onClick={() => handleVoiceTrigger("teeth")}
                            disabled={isListeningForTeeth || toothBrushed}
                            className={`text-[8.5px] font-bold px-2.5 py-1 rounded transition cursor-pointer flex items-center gap-1 ${
                              toothBrushed 
                                ? "bg-teal-900/20 text-teal-300 border border-teal-500/30" 
                                : isListeningForTeeth 
                                  ? "bg-indigo-600 text-white animate-pulse" 
                                  : "bg-indigo-950 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-900"
                            }`}
                          >
                            <Mic className="w-2.5 h-2.5" />
                            {toothBrushed ? "Verified Yes" : isListeningForTeeth ? "Analyzing sound..." : "Trigger Voice AI"}
                          </button>
                        </div>
                      )}

                      {verificationMode === "pacing" && (
                        <div className="mt-1">
                          <p className="text-[8px] text-slate-400 leading-normal mb-1 font-mono">
                            Quiet guide plays timer for 1-minute. Keep focused!
                          </p>
                          <div className="flex items-center justify-between bg-black/40 px-2 py-0.5 rounded border border-white/5">
                            <span className="text-[9px] font-mono text-amber-200">
                              ⏱️ {formatTimer(brushingSeconds)}
                            </span>
                            <button
                              onClick={() => { setBrushingPlaying(!brushingPlaying); playPeacefulBell(523, 0.1); }}
                              className={`text-[8px] font-bold px-2 py-0.5 rounded transition cursor-pointer ${brushingPlaying ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}
                            >
                              {brushingPlaying ? "Pause Ticks" : "Play Brushing Song"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* NODE 2: Pajamas */}
                  <div className="flex items-start gap-3 relative z-10 p-2.5 rounded-xl bg-black/25 border border-white/[0.02]">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all shrink-0 ${
                      pjOn ? 'bg-emerald-950/40 border-teal-400 scale-105' : 'bg-slate-950 border-indigo-900'
                    }`}>
                      {pjOn ? <CheckCircle2 className="w-6 h-6 text-teal-400" /> : <span className="text-xl">🥋</span>}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className={`text-xs font-bold leading-tight ${pjOn ? 'text-teal-300 line-through' : 'text-slate-100'}`}>
                        2. Slip on Cozy Space Pajamas
                      </h4>
                      
                      {verificationMode === "manual" && (
                        <div className="mt-1.5 flex items-center justify-end">
                          <button
                            onClick={() => { setPjOn(!pjOn); playPeacefulBell(440, 0.1); }}
                            className="bg-indigo-950 text-indigo-200 text-[8.5px] font-bold px-3 py-1 border border-indigo-500/20 rounded hover:bg-indigo-900 cursor-pointer"
                          >
                            {pjOn ? "Reset Target" : "Confirm On ✓"}
                          </button>
                        </div>
                      )}

                      {verificationMode === "voice" && (
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-[8px] text-zinc-400">Listens for "Soft!" response</span>
                          <button
                            onClick={() => handleVoiceTrigger("pj")}
                            disabled={isListeningForPj || pjOn}
                            className={`text-[8.5px] font-bold px-2.5 py-1 rounded transition cursor-pointer flex items-center gap-1 ${
                              pjOn 
                                ? "bg-teal-900/20 text-teal-300 border border-teal-500/30" 
                                : isListeningForPj 
                                  ? "bg-indigo-600 text-white animate-pulse" 
                                  : "bg-indigo-950 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-900"
                            }`}
                          >
                            <Mic className="w-2.5 h-2.5" />
                            {pjOn ? "Verified Cozy" : isListeningForPj ? "Analyzing sound..." : "Trigger Voice AI"}
                          </button>
                        </div>
                      )}

                      {verificationMode === "pacing" && (
                        <div className="mt-1">
                          <p className="text-[8px] text-slate-400 leading-normal mb-1 font-mono">
                            Quiet wind-down pacing timer for dressing up.
                          </p>
                          <div className="flex items-center justify-between bg-black/40 px-2 py-0.5 rounded border border-white/5">
                            <span className="text-[9px] font-mono text-amber-200">
                              ⏱️ {formatTimer(pjSeconds)}
                            </span>
                            <button
                              onClick={() => { setPjPlaying(!pjPlaying); playPeacefulBell(523, 0.1); }}
                              className={`text-[8px] font-bold px-2 py-0.5 rounded transition cursor-pointer ${pjPlaying ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}
                            >
                              {pjPlaying ? "Pause Ticks" : "Play PJ Story"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* NODE 3: Companion list */}
                  <div className="flex flex-col relative z-10 p-2.5 rounded-xl bg-black/25 border border-white/[0.02]">
                    <h4 className="text-xs font-bold text-[#ffdf9e] flex items-center gap-1">
                      🧸 3. Select tonight's Sleep Guardian
                    </h4>
                    <div className="grid grid-cols-3 gap-1.5 mt-2">
                      {guardians.map(g => (
                        <button
                          key={g.name}
                          onClick={() => { setSelectedGuardian(g.name); playPeacefulBell(330 + Math.random() * 200, 0.1); }}
                          className={`p-1.5 rounded-xl border text-center transition cursor-pointer ${
                            selectedGuardian === g.name 
                              ? 'bg-indigo-900/50 border-amber-300 text-white font-black' 
                              : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-indigo-800'
                          }`}
                        >
                          <span className="text-lg block">{g.emoji}</span>
                          <span className="text-[8.5px] whitespace-nowrap font-medium block">{g.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Voice Sim bars */}
                {(isListeningForTeeth || isListeningForPj) && (
                  <div className="text-center bg-indigo-950/40 border border-indigo-500/20 p-2 rounded-xl animate-pulse">
                    <span className="text-[9px] text-[#ffdf9e] font-mono block">
                      🔊 AI Voice Recognition Service Active... Say "Finished"
                    </span>
                    <div className="flex justify-center items-center gap-1 mt-1">
                      <span className="w-1 h-3 rounded-full bg-amber-400 animate-bounce" />
                      <span className="w-1 h-5 rounded-full bg-amber-300 animate-bounce delay-100" />
                      <span className="w-1 h-4 rounded-full bg-amber-200 animate-bounce delay-150" />
                    </div>
                  </div>
                )}
              </div>

              {/* Proceed Button */}
              <div className="mt-3">
                <button
                  onClick={() => { setStep("wish"); playPeacefulBell(523, 0.2); }}
                  disabled={!toothBrushed || !pjOn}
                  className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    toothBrushed && pjOn 
                      ? "bg-amber-300 text-indigo-950 hover:bg-amber-200 active:scale-98 shadow-lg shadow-amber-300/10" 
                      : "bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5"
                  }`}
                  id="btn-quest-next-wish"
                >
                  {!toothBrushed || !pjOn ? "Complete Routine Nodes..." : "Shape Sleep Wish ➔"}
                </button>
                <p className="text-center text-[8px] font-mono mt-1 text-slate-500">
                  Completing Bedtime routine nodes earns you Star Points and lights up tonight's constellation!
                </p>
              </div>
            </motion.div>
          )}

          {/* STEP 2: STORY WISH CANVAS */}
          {step === "wish" && (
            <motion.div
              key="wish"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex-1 p-5 flex flex-col justify-between"
              id="quest-wish-screen"
            >
              <div>
                <div className="text-center mb-4">
                  <span className="text-2xl animate-spin inline-block">✨</span>
                  <p className="text-[10px] text-[#ffdf9e] uppercase font-mono tracking-widest mt-1">Starlight Wishing Node</p>
                  <h3 className="text-sm font-bold text-white mt-1">Shape Tonight's Dream Star</h3>
                  <p className="text-[9.5px] text-indigo-300 max-w-sm mx-auto mt-1 leading-relaxed">
                    What peaceful tale should {activeProfile.name} drift off to? Enter a custom idea or select template suggestions below.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#0b1029] border border-white/10 p-4 rounded-2xl shadow-xl">
                    <span className="text-[8px] uppercase font-mono text-amber-200">Bedtime Sleep Wish Canvas</span>
                    <textarea
                      rows={4}
                      value={childWishInput}
                      onChange={(e) => setChildWishInput(e.target.value)}
                      className="w-full text-xs font-bold text-indigo-100 bg-transparent border-0 focus:ring-0 p-0 mt-1 leading-relaxed resize-none focus:outline-none"
                      placeholder="E.g., Space rabbits leaping on vanilla-scented clouds..."
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5 justify-center py-2">
                    {["Marshmallow Caves", "Space Sailboats", "Sleeping Dinos", "Cozy Raindrops", "Floaty Moons"].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => { setChildWishInput(preset); playPeacefulBell(440, 0.1); }}
                        className="text-[9px] font-bold bg-indigo-950/60 hover:bg-slate-900 text-indigo-200 border border-indigo-400/10 px-2.5 py-1 rounded-full transition cursor-pointer"
                      >
                        ✦ {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action launchers */}
              <div className="space-y-2">
                <button
                  onClick={handleGenerateStory}
                  className="w-full bg-[#ffdf9e] hover:bg-amber-300 text-indigo-950 py-3 rounded-xl text-xs uppercase font-extrabold tracking-widest flex items-center justify-center gap-2 active:scale-95 cursor-pointer shadow-lg shadow-yellow-400/5"
                  id="btn-quest-launch"
                >
                  <Sparkles className="w-4 h-4 text-indigo-950 animate-pulse" /> Create Slow AI Bedtime Fable
                </button>
                
                <button 
                  onClick={() => { setStep("map"); playPeacefulBell(330, 0.1); }}
                  className="w-full text-center text-[10px] text-slate-500 hover:text-slate-200 font-mono py-1 cursor-pointer"
                >
                  Go Back to Map
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PLAYFUL LAUNCHING */}
          {step === "launching" && (
            <motion.div
              key="launching"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center p-6 text-center"
              id="quest-launching-screen"
            >
              <motion.div 
                animate={{ y: [0, -12, 0], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="text-5xl mb-4"
              >
                🚀
              </motion.div>
              
              <h3 className="text-sm font-black text-white uppercase tracking-wider animate-pulse flex items-center gap-1.5 justify-center">
                Weaving {selectedGuardian}'s Sleep Rocket...
              </h3>
              <p className="text-[10px] text-indigo-300 mt-2 max-w-xs leading-relaxed font-mono">
                Calling Gemini to formulate a safe, quiet, slow-paced bedtime story integrating "{childWishInput}"...
              </p>

              <div className="w-48 bg-slate-900 border border-white/5 h-2 rounded-full overflow-hidden mt-6 mx-auto">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.5, ease: "easeInOut" }}
                  className="bg-amber-300 h-full"
                />
              </div>

              <div className="text-[9px] text-[#ffdf9e]/80 italic mt-3 font-mono">
                *Tuning down screen frequencies. Preparing child ear-safe space...*
              </div>
            </motion.div>
          )}

          {/* STEP 4: INTERACTIVE PLAY STORY SCREEN */}
          {step === "sleeping" && activeStory && (
            <motion.div
              key="sleeping"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 p-4 flex flex-col justify-between overflow-y-auto"
              id="quest-playing-screen"
            >
              <div className="space-y-4">
                
                {/* Visual Header / Dimmer sliders */}
                <div className="bg-slate-950/70 p-2.5 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-amber-200">{activeStory.title}</span>
                    
                    {/* Favorite offline save toggle */}
                    <button 
                      onClick={() => {
                        playPeacefulBell(600, 0.2);
                        if (isFavorite) {
                          onRemoveFavorite(activeStory.id);
                        } else {
                          onAddFavorite(activeStory);
                        }
                      }}
                      className="p-1 cursor-pointer transition text-[#e2e8f0]"
                      title="Favorite Story"
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-400"}`} />
                    </button>
                  </div>
                  <span className="text-[8px] text-zinc-500 font-mono block mt-0.5">Guided by {selectedGuardian}</span>
                </div>

                {/* Simulated Breathing visual rhythm orb */}
                <div className="flex flex-col items-center">
                  <motion.div 
                    animate={{ 
                      scale: breathingPhase === "In" ? 1.25 : breathingPhase === "Hold" ? 1.25 : 0.95,
                      boxShadow: breathingPhase === "In" 
                        ? "0 0 25px rgba(234, 179, 8, 0.45)" 
                        : "0 0 10px rgba(99, 102, 241, 0.2)"
                    }}
                    transition={{ duration: breathingPhase === "Hold" ? 3 : 4, ease: "easeInOut" }}
                    className="w-18 h-18 rounded-full bg-slate-950 border-2 border-yellow-200/50 flex flex-col items-center justify-center text-center my-1 z-10"
                  >
                    <span className="text-xl">💤</span>
                    <span className="text-[7.5px] font-bold text-[#ffdf9e] leading-none uppercase">{breathingPhase === "Hold" ? "Hold Breath" : `Breathe ${breathingPhase}`}</span>
                  </motion.div>
                  <span className="text-[8px] tracking-wider text-slate-500 font-mono">Infant Sleep Breathing Sync Assist</span>
                </div>

                {/* Scrollable Story content section */}
                <div className="bg-[#030514]/90 border border-indigo-950 p-4 rounded-xl max-h-52 overflow-y-auto leading-relaxed shadow-inner">
                  <div className="text-xs text-indigo-100 font-medium space-y-3 font-serif">
                    {activeStory.text.split("\n\n").map((para, pIdx) => {
                      const isBreathingCue = para.includes("[") && para.includes("]");
                      return (
                        <p 
                          key={pIdx} 
                          className={`transition-colors duration-300 ${isBreathingCue ? "text-amber-200 italic font-sans font-bold text-center border-y border-white/5 py-1.5" : "text-indigo-100"}`}
                        >
                          {para.split(" ").map((word, wIdx) => {
                            const wordPos = pIdx * 10 + wIdx;
                            const isHighlighted = wordPos <= highlightedWordIndex && narratorPlaying && !isBreathingCue;
                            return (
                              <span 
                                key={wIdx} 
                                className={`mr-1 inline-block transition-all duration-300 ${
                                  isHighlighted 
                                    ? "text-yellow-200 scale-105 font-black drop-shadow-[0_0_5px_rgba(253,224,71,0.2)]" 
                                    : ""
                                }`}
                              >
                                {word}
                              </span>
                            );
                          })}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Dashboard parents audio controls (Sound, sliders, dimmer) */}
                <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 space-y-2 text-[9.5px]">
                  <span className="font-mono text-indigo-300 uppercase font-black block">⚙️ Parents Sound & Dimmer Cockpit</span>
                  
                  {/* Row 1: Ambient Sound Type selector */}
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Ambient Background Synth:</span>
                    <select
                      value={ambientSoundType}
                      onChange={(e) => {
                        setAmbientSoundType(e.target.value as any);
                        playPeacefulBell(330, 0.1);
                      }}
                      className="bg-slate-900 text-[9px] border border-white/10 rounded px-2 py-0.5 text-indigo-300 font-mono outline-none focus:border-amber-300 cursor-pointer"
                    >
                      <option value="space-lullaby">✨ Space Lullaby</option>
                      <option value="soft-drone">🧘 Soft Drone Hum</option>
                      <option value="delta-waves">🌊 Sleep Delta Waves</option>
                      <option value="none">🔇 No hum</option>
                    </select>
                  </div>

                  {/* Slider controls: background volume + screen dimmer */}
                  <div className="grid grid-cols-2 gap-3 mt-1 pt-1 border-t border-white/5">
                    
                    {/* Background audio loop volume */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 uppercase font-mono text-[8px]">Ambient Vol ({Math.round(ambientVolume * 100)}%)</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step="0.1" 
                        value={ambientVolume}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setAmbientVolumeState(v);
                          setAmbientVolume(v);
                        }}
                        className="w-full accent-amber-300 h-1 rounded" 
                      />
                    </div>

                    {/* Dark Screen Shield dimmer */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 uppercase font-mono text-[8px]">Bedtime Shield Dim ({dimmerLevel}%)</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="99" 
                        value={dimmerLevel}
                        onChange={(e) => setDimmerLevel(Number(e.target.value))}
                        className="w-full accent-indigo-400 h-1 rounded" 
                      />
                    </div>

                  </div>

                  {/* Sliders: Speech Narration Pitch & Speed */}
                  <div className="grid grid-cols-2 gap-3 pt-1 border-t border-white/5">
                    
                    {/* Speech Speed */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 uppercase font-mono text-[8px]">Narrator Speed ({narratorSpeed}x)</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.4" 
                        max="0.9" 
                        step="0.05" 
                        value={narratorSpeed}
                        onChange={(e) => setNarratorSpeed(Number(e.target.value))}
                        className="w-full accent-amber-300 h-1 rounded" 
                      />
                    </div>

                    {/* Speech Pitch */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 uppercase font-mono text-[8px]">Narrator Pitch ({narratorPitch})</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="1.2" 
                        step="0.05" 
                        value={narratorPitch}
                        onChange={(e) => setNarratorPitch(Number(e.target.value))}
                        className="w-full accent-indigo-400 h-1 rounded" 
                      />
                    </div>

                  </div>
                </div>

              </div>

              {/* Narrator Playback Controls */}
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <button
                  onClick={handleResetQuest}
                  className="text-[10px] text-zinc-500 hover:text-[#ffdf9e] flex items-center gap-1 font-mono cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Back to Map
                </button>

                <button
                  onClick={handleToggleNarrator}
                  className="bg-indigo-950 hover:bg-slate-900 text-white border border-indigo-400/30 px-5 py-2 rounded-xl text-xs font-black font-mono active:scale-95 cursor-pointer flex items-center gap-1.5"
                >
                  {narratorPlaying ? <Pause className="w-3.2 h-3.2 text-[#ffdf9e]" /> : <Play className="w-3.2 h-3.2 text-emerald-400" />}
                  {narratorPlaying ? "Mute Voice" : "Play Narrator"}
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Footer Design Accents */}
      <div className="px-5 py-2.5 border-t border-white/5 bg-slate-950/20 flex items-center justify-between text-[8px] text-slate-500 font-mono mt-auto select-none">
        <span>Concept C: Starry Quest</span>
        <span>Aesthetic: Playful Deep Indigo</span>
        <span>P0: Child Breathing Loop</span>
      </div>
    </div>
  );
}
