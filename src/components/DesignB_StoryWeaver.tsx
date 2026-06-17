import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Sliders, Sparkles, BookOpen, VolumeX, Volume2, Plus, Check, Waves, ShieldCheck, Heart, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Child {
  id: string;
  name: string;
  age: number;
  avatar: string;
  color: string;
}

interface DesignBProps {
  childrenProfiles: Child[];
  activeChildId: string;
  onSelectChild: (id: string) => void;
}

export default function DesignB_StoryWeaver({
  childrenProfiles,
  activeChildId,
  onSelectChild,
}: DesignBProps) {
  const [step, setStep] = useState<"builder" | "compiling" | "player">("builder");
  const [moralFocus, setMoralFocus] = useState("Restful Mind");
  const [characterName, setCharacterName] = useState("Barnaby the Bear");
  const [parentNote, setParentNote] = useState("Helped tidy toys today & loves red balloons");
  const [narratorSpeed, setNarratorSpeed] = useState("0.85x (Calming)");
  const [musicBackdrop, setMusicBackdrop] = useState("Pink Cosmic Noise");
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState<"editor" | "library">("editor");

  const activeChild = childrenProfiles.find(c => c.id === activeChildId) || childrenProfiles[0];

  // Mock compiled recipe
  const recipeStats = [
    { label: "Narrative", pct: 60, color: "bg-indigo-400" },
    { label: "Relaxation Prompts", pct: 20, color: "bg-teal-400" },
    { label: "Fading Outro Drift", pct: 20, color: "bg-amber-300" },
  ];

  // Story generation simulation
  const handleCompile = () => {
    setStep("compiling");
    setTimeout(() => {
      setStep("player");
    }, 4000);
  };

  const morals = [
    { id: "Restful Mind", icon: <Sliders className="w-3.5 h-3.5" />, desc: "Focuses on winding down thoughts" },
    { id: "Kindness Matters", icon: <Heart className="w-3.5 h-3.5" />, desc: "A narrative on helping others" },
    { id: "Sleep Courage", icon: <ShieldCheck className="w-3.5 h-3.5" />, desc: "Friendly tales about dark-sky comfort" }
  ];

  const backupStories = [
    { title: "The Sleepy Balloon Float", duration: "18m", rating: "Loved 6 times" },
    { title: "Boco's Gentle Forest Tidy", duration: "25m", rating: "Loved 2 times" },
    { title: "Deep Sea Shell Symphony", duration: "32m", rating: "Never heard" }
  ];

  return (
    <div className="w-full max-w-md mx-auto aspect-video min-h-[640px] rounded-3xl overflow-hidden shadow-2xl border border-white/5 bg-[#0e0f12] text-[#f1f3f9] flex flex-col relative tracking-wide font-sans" id="design-b-container">
      
      {/* Editorial Header */}
      <div className="px-5 py-4 border-b border-white/5 bg-[#14151a] flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#a3a3a3] block">AI Co-Director Labs</span>
          <h2 className="text-sm font-space font-extrabold tracking-tight text-white flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-amber-300" /> Story-Weaver Lab
          </h2>
        </div>

        {/* Profile switches */}
        <select 
          value={activeChildId}
          onChange={(e) => onSelectChild(e.target.value)}
          className="text-xs bg-black/40 text-amber-200 border border-white/10 px-2 py-1 rounded-lg font-mono focus:outline-none"
        >
          {childrenProfiles.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.age}y)</option>
          ))}
        </select>
      </div>

      {/* Tabs */}
      {step === "builder" && (
        <div className="flex border-b border-white/5 bg-[#14151a]/40 text-xs font-mono">
          <button 
            onClick={() => setActiveTab("editor")} 
            className={`flex-1 py-2.5 text-center transition cursor-pointer border-b-2 ${activeTab === "editor" ? "border-amber-300 text-amber-300 bg-white/[0.02]" : "border-transparent text-slate-400"}`}
          >
            [ WEAVER ENGINE ]
          </button>
          <button 
            onClick={() => setActiveTab("library")} 
            className={`flex-1 py-2.5 text-center transition cursor-pointer border-b-2 ${activeTab === "library" ? "border-amber-300 text-amber-300 bg-white/[0.02]" : "border-transparent text-slate-400"}`}
          >
            [ PREVIOUS RECIPES ({backupStories.length}) ]
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* STEP 1: STORY BUILDER ENGINE */}
        {step === "builder" && activeTab === "editor" && (
          <motion.div
            key="builder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 p-5 overflow-y-auto space-y-4"
          >
            {/* Quick Context Tip */}
            <div className="bg-[#14151a] p-3 rounded-xl border border-white/5 text-[11px] text-zinc-300 flex items-start gap-2 leading-relaxed">
              <span className="text-[#ffdf9e] text-base">✏️</span>
              <div>
                <span className="font-semibold text-white block">Customized Sleep Formulation</span>
                Weave custom details about <span className="text-amber-200">{activeChild.name}</span>'s day to help them process wins, unwind anxiety, and drift into slumber.
              </div>
            </div>

            {/* Config Option 1: Moral theme */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-[#a3a3a3] uppercase tracking-wider block">Sleep Moral Foundation</label>
              <div className="space-y-1.5">
                {morals.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMoralFocus(m.id)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start justify-between transition cursor-pointer select-none ${
                      moralFocus === m.id 
                        ? "bg-[#181920] border-amber-300/40 text-amber-100" 
                        : "bg-[#121318] border-white/5 hover:bg-white/[0.03] text-zinc-400"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-semibold text-zinc-200 block">{m.id}</span>
                      <span className="text-[10px] text-zinc-500 mt-0.5 block">{m.desc}</span>
                    </div>
                    {moralFocus === m.id && <span className="text-amber-300 text-xs">✓ Active</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Config Option 2: Custom input detailer */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-[#a3a3a3] uppercase tracking-wider block">Character & Daily Anchors</label>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] text-zinc-500 block mb-0.5 font-mono">Hero Companion</span>
                    <input
                      type="text"
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
                      className="w-full text-xs bg-[#121318] border border-white/5 p-2 rounded-lg text-slate-200 focus:outline-none focus:border-amber-300"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block mb-0.5 font-mono">Pacing Soundscape</span>
                    <select
                      value={musicBackdrop}
                      onChange={(e) => setMusicBackdrop(e.target.value)}
                      className="w-full text-xs bg-[#121318] border border-white/5 p-2 rounded-lg text-slate-200 focus:outline-none focus:border-[#ffdf9e]"
                    >
                      <option>Pink Cosmic Noise</option>
                      <option>Subtle Lake Ripple</option>
                      <option>Whispering Woods Wind</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-zinc-500 block mb-0.5 font-mono">Daily Reflection Anchor (AI Personalization)</span>
                  <textarea
                    rows={2}
                    value={parentNote}
                    onChange={(e) => setParentNote(e.target.value)}
                    placeholder="E.g., helped tidy his shoes, had fun with Grandma..."
                    className="w-full text-xs bg-[#121318] border border-white/5 p-2 rounded-lg text-slate-200 focus:outline-none focus:border-amber-300 resize-none font-mono"
                  />
                  <span className="text-[9px] text-teal-400/80 block mt-0.5 font-mono">✦ Conversational AI will translate this safely into dream metaphors.</span>
                </div>
              </div>
            </div>

            {/* Config Option 3: Sleep Voice Speeds */}
            <div className="space-y-1.5 bg-[#14151a]/60 p-3 rounded-xl border border-white/5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">Sleep Whisper Speed</span>
                <span className="font-mono text-amber-200 text-xs font-bold">{narratorSpeed}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["0.95x (Slow)", "0.85x (Calming)", "0.75x (Sunset)"].map((speed) => (
                  <button
                    key={speed}
                    onClick={() => setNarratorSpeed(speed)}
                    className={`py-1 text-[10px] font-mono rounded cursor-pointer ${narratorSpeed === speed ? "bg-amber-100/10 text-amber-200 border border-amber-200/30" : "bg-black/30 border border-transparent text-slate-500"}`}
                  >
                    {speed.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Build Blueprint Preview */}
            <div className="space-y-2 bg-[#121318] border border-dashed border-white/10 p-3 rounded-xl" id="structure-blueprint">
              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                <span>FORMULATION RECIPE</span>
                <span>TOTAL: 25 MINS</span>
              </div>
              <div className="flex w-full h-1.5 rounded-full overflow-hidden bg-zinc-800">
                {recipeStats.map((st) => (
                  <div key={st.label} style={{ width: `${st.pct}%` }} className={`${st.color} h-full`} title={`${st.label}: ${st.pct}%`} />
                ))}
              </div>
              <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                {recipeStats.map(s => (
                  <span key={s.label} className="flex items-center gap-1">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${s.color}`} /> {s.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Build Action */}
            <button
              onClick={handleCompile}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-mono uppercase font-black text-xs py-3 rounded-xl tracking-widest cursor-pointer border border-white/10 transition active:scale-[0.98]"
              id="btn-weaver-compile"
            >
              [ COMPILE STORIES & SOUND LAYERS ]
            </button>
          </motion.div>
        )}

        {/* STEP 1b: PREVIOUS LIBRARY FLOW */}
        {step === "builder" && activeTab === "library" && (
          <motion.div
            key="library"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 p-5 overflow-y-auto space-y-3"
            id="saved-recipes-library"
          >
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-zinc-400">Offline Cached Favorites</span>
              <span className="text-amber-200 text-[10px] font-mono">Premium Unlimited Storage</span>
            </div>
            {backupStories.map((st) => (
              <div 
                key={st.title} 
                onClick={() => {
                  setCharacterName(st.title === "The Sleepy Balloon Float" ? "Barnaby" : "Boco");
                  setStep("player");
                }}
                className="bg-[#121318] border border-white/5 hover:border-amber-100/10 p-3.5 rounded-xl flex justify-between items-center cursor-pointer transition select-none"
              >
                <div>
                  <h4 className="text-xs font-semibold text-slate-100">{st.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-zinc-500 font-mono">
                    <span>⏱ {st.duration}</span>
                    <span>•</span>
                    <span className="text-amber-300">★ {st.rating}</span>
                  </div>
                </div>
                <button className="text-[10px] bg-zinc-800 hover:bg-zinc-700 text-slate-300 px-3 py-1 rounded-lg font-mono">
                  Play Instant
                </button>
              </div>
            ))}

            <div className="text-center p-3 text-xs border border-dashed border-white/5 rounded-xl text-zinc-500 font-mono mt-10">
              Only premium subscribers can pre-generate stories overnight for offline travel.
            </div>
          </motion.div>
        )}

        {/* STEP 2: COMPILING PROGRESS */}
        {step === "compiling" && (
          <motion.div
            key="compiling"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center font-mono"
            id="compiling-screen-b"
          >
            <Sparkles className="w-8 h-8 text-amber-300 animate-spin mb-4" />
            <span className="text-xs uppercase text-zinc-400 font-bold block mb-1">COMPILING AI BEDTIME WAVE</span>
            <span className="text-[10px] text-zinc-500">Injecting moral: "{moralFocus}"</span>
            <span className="text-[10px] text-teal-300">Resolving parameter: "{characterName}"</span>

            <div className="mt-8 space-y-1.5 w-60 text-left">
              <div className="flex justify-between text-[8px] text-zinc-600">
                <span>SYNTACTIC STORY SMOOTHING</span>
                <span>OK</span>
              </div>
              <div className="flex justify-between text-[8px] text-zinc-600">
                <span>NARRATOR WHISPER FREQUENCY GENERATION</span>
                <span className="text-emerald-400">96.4%</span>
              </div>
              <div className="flex justify-between text-[8px] text-zinc-600">
                <span>SUBTLE MUSIC LAYERING</span>
                <span className="animate-pulse text-amber-300">WAIT</span>
              </div>
            </div>

            <div className="w-56 bg-zinc-900 h-1 rounded-full overflow-hidden mt-6 mx-auto">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.8, ease: "easeInOut" }}
                className="bg-amber-300 h-full"
              />
            </div>
          </motion.div>
        )}

        {/* STEP 3: PLAYING DECK */}
        {step === "player" && (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 p-5 flex flex-col justify-between overflow-y-auto"
            id="playing-deck-b"
          >
            <div className="text-center">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">[ CO-DIRECTOR active ]</span>
              <h3 className="text-sm font-space font-extrabold text-white mt-1">Weaving tale of: {characterName}</h3>
              <p className="text-[10px] text-zinc-400 mt-1 font-mono">Pacing: {narratorSpeed} • sound: {musicBackdrop}</p>
            </div>

            {/* Synthesizer audio waves visualizer */}
            <div className="bg-black/40 h-28 my-4 rounded-xl border border-white/5 flex flex-col items-center justify-center p-3 relative overflow-hidden" id="synth-waveform">
              <div className="absolute top-2 left-3 font-mono text-[8px] text-zinc-600">AUDIO-RESISTANCE SPECTROGRAM</div>
              
              {/* Actual graphic bars */}
              <div className="flex items-center justify-center gap-1.5 h-16 w-full z-10">
                {Array.from({ length: 24 }).map((_, i) => {
                  const animDur = 0.5 + Math.random() * 1.5;
                  const heightFactor = 15 + Math.random() * 50;
                  return (
                    <motion.div
                      key={i}
                      animate={isPlaying ? { height: [`${heightFactor - 10}px`, `${heightFactor + 25}px`, `${heightFactor - 15}px`] } : { height: "4px" }}
                      transition={{ repeat: Infinity, duration: animDur, ease: "easeInOut" }}
                      className="w-1.5 rounded-full bg-indigo-500/30 border-t border-amber-300/40"
                    />
                  );
                })}
              </div>

              <div className="flex justify-between w-full text-[8px] text-zinc-600 font-mono mt-1.5 px-1.5 border-t border-white/5 pt-1.5">
                <span>0:00 START</span>
                <span className="text-amber-200 italic">SLOW PACING APEX</span>
                <span>25:00 SLEEP</span>
              </div>
            </div>

            {/* Subtitle Telebox */}
            <div className="bg-[#121318] p-3 rounded-xl border border-white/5 text-[11px] leading-relaxed text-zinc-300 font-mono italic">
              "The glowing balloon bounced softly on Barnaby's furry nose, bringing with it a deep scent of field chamomile..."
            </div>

            {/* Deck volume controller */}
            <div className="bg-black/35 rounded-xl border border-white/5 p-3 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2 text-zinc-400">
                <Volume2 className="w-4 h-4 text-amber-300" />
                <span>Ambient volume balance</span>
              </div>
              <span className="font-mono text-zinc-500 text-[10px]">Adjust Master Slider below</span>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-2">
              <button
                onClick={() => setStep("builder")}
                className="text-xs text-zinc-500 hover:text-white font-mono flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Adjust Recipe
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-amber-300 hover:bg-amber-200 text-black px-6 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black ml-0.5" />}
                {isPlaying ? "Pause Session" : "Resume Session"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-5 py-3 border-t border-white/5 bg-[#14151a] flex items-center justify-between text-[10px] text-zinc-500 font-mono mt-auto">
        <span>Concept B: Tech Editorial</span>
        <span>Aesthetic: Charcoal Modern</span>
        <span>P0: Highly Configurable</span>
      </div>
    </div>
  );
}
