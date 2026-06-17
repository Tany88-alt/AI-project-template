import React, { useState } from "react";
import { Star, Award, Heart, Trash2, Calendar, Clock, Sparkles, BookOpen, ChevronRight, Compass } from "lucide-react";
import { ChildProfile, BedtimeStory } from "../types";
import { playPeacefulBell } from "../utils/audio";

interface ConstellationBookProps {
  activeProfile: ChildProfile;
  favoriteStories: BedtimeStory[];
  onPlayStory: (story: BedtimeStory) => void;
  onRemoveFavorite: (id: string) => void;
  onAddStarToConstellation: (x: number, y: number) => void;
  onResetConstellation: () => void;
}

export default function ConstellationBook({
  activeProfile,
  favoriteStories,
  onPlayStory,
  onRemoveFavorite,
  onAddStarToConstellation,
  onResetConstellation,
}: ConstellationBookProps) {
  const [constellationDrawing, setConstellationDrawing] = useState(true);

  // Define some celestial constellation dot connectors for the cute background shape
  // (e.g. Snoozy Bunny shape coordinates)
  const templatePoints = [
    { x: 30, y: 35, label: "Left Ear" },
    { x: 50, y: 15, label: "Crown Star" },
    { x: 70, y: 35, label: "Right Ear" },
    { x: 50, y: 45, label: "Dreamer Brow" },
    { x: 25, y: 65, label: "Slumber Paw" },
    { x: 50, y: 80, label: "Heart Star" },
    { x: 75, y: 65, label: "Cozy Toe" },
  ];

  const handleGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.top) * 100); // normalized coordinates
    // Constrain to nice boundaries
    const safeX = Math.min(Math.max(x, 5), 95);
    const safeY = Math.min(Math.max(Math.round(((e.clientY - rect.top) / rect.height) * 100), 5), 95);

    playPeacefulBell(440 + Math.random() * 200, 0.1);
    onAddStarToConstellation(safeX, safeY);
  };

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  return (
    <div className="space-y-5" id="constellation-book-panel">
      {/* High contrast visual capsule */}
      <div className="bg-[#0b0e25] border border-indigo-500/20 p-4 rounded-2xl relative overflow-hidden shadow-xl" id="book-overview-card">
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <span className="text-3xl">{activeProfile.avatar}</span>
          <div>
            <h3 className="text-sm font-black text-white">{activeProfile.name}'s Constellation Book</h3>
            <p className="text-[10px] text-indigo-300 font-mono">Weekly Sleep Voyager Tracker</p>
          </div>
        </div>

        {/* Quick dashboard figures */}
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div className="bg-black/30 p-2 rounded-xl border border-white/5">
            <span className="text-indigo-400 text-[10px] block font-mono">Star points</span>
            <span className="text-sm font-black text-amber-200 mt-0.5 block flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> {activeProfile.starPoints}
            </span>
          </div>
          <div className="bg-black/30 p-2 rounded-xl border border-white/5">
            <span className="text-indigo-400 text-[10px] block font-mono">Streak count</span>
            <span className="text-sm font-black text-rose-300 mt-0.5 block">
              🔥 {activeProfile.streakCount} days
            </span>
          </div>
          <div className="bg-black/30 p-2 rounded-xl border border-white/5">
            <span className="text-indigo-400 text-[10px] block font-mono">Minutes story</span>
            <span className="text-sm font-black text-teal-300 mt-0.5 block flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-300" /> {activeProfile.sleepMinutes}m
            </span>
          </div>
        </div>

        {/* Weekly schedule trackers */}
        <div className="mt-4 bg-[#050613]/80 p-3 rounded-xl border border-indigo-950">
          <span className="text-[9px] uppercase font-mono tracking-wider text-indigo-300 flex items-center gap-1 mb-2">
            <Calendar className="w-3 h-3" /> Weekly Routine completions
          </span>
          <div className="flex justify-between items-center gap-1">
            {daysOfWeek.map((day, idx) => {
              // Highlight if logged
              const isCompleted = activeProfile.completedDays && activeProfile.completedDays.includes(day);
              return (
                <div key={day} className="flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    isCompleted 
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 scale-105" 
                      : "bg-slate-900 text-slate-500 border border-white/5"
                  }`}>
                    {isCompleted ? "✓" : daysOfWeek[idx][0]}
                  </div>
                  <span className="text-[8px] text-zinc-500 mt-1 font-mono">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Constellation Tracker Star Map */}
      <div className="bg-[#0b0e25] border border-indigo-500/20 p-4 rounded-2xl flex flex-col" id="constellation-sandbox-holder">
        <div className="flex justify-between items-center mb-2.5">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-amber-200" /> Interactive Constellation Star Map
            </h4>
            <p className="text-[9px] text-slate-400 font-mono mt-0.5">Tap the dark sky below to place stars and light up the Cosmic Bunny!</p>
          </div>
          <button 
            onClick={onResetConstellation}
            className="text-[9px] bg-indigo-950/40 hover:bg-indigo-900 border border-indigo-500/20 text-indigo-300 px-2 py-1 rounded font-mono transition cursor-pointer"
          >
            Reset Sky
          </button>
        </div>

        {/* Interactive canvas grid */}
        <div 
          onClick={handleGridClick}
          className="relative w-full aspect-square bg-[#030514] border border-indigo-500/15 rounded-xl overflow-hidden cursor-crosshair select-none"
          id="stargaze-interaction-sky"
        >
          {/* Subtle grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          {/* Space guardian silhouette guidance stars */}
          {constellationDrawing && templatePoints.map((pt, i) => (
            <div 
              key={`tmpl-${i}`}
              className="absolute w-1.5 h-1.5 border border-amber-500/25 bg-amber-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              title={pt.label}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6px] font-mono whitespace-nowrap text-amber-500/40 mt-3">
                {pt.label}
              </div>
            </div>
          ))}

          {/* Connected Lines between the active star points */}
          {activeProfile.constellationStars && activeProfile.constellationStars.length > 1 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <path 
                d={activeProfile.constellationStars.map((st, i) => `${i === 0 ? 'M' : 'L'} ${(st.x / 100) * 100}% ${(st.y / 100) * 100}%`).join(' ')} 
                fill="none" 
                stroke="rgba(253, 224, 71, 0.4)" 
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </svg>
          )}

          {/* Active placed stars */}
          {activeProfile.constellationStars && activeProfile.constellationStars.map((star) => (
            <div 
              key={star.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-ping"
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
            >
              <Star className="w-5 h-5 text-amber-200 fill-amber-300" />
            </div>
          ))}

          {/* Centered glowing helper when empty */}
          {activeProfile.constellationStars?.length === 0 && (
            <div className="absolute inset-x-4 top-1/3 text-center pointer-events-none opacity-55 animate-pulse">
              <Sparkles className="w-6 h-6 text-indigo-400 mx-auto mb-1" />
              <span className="text-[10px] text-indigo-200 block font-mono">No stars lit tonight.</span>
              <span className="text-[9px] text-zinc-500 block mt-0.5">Finish a Bedtime Story or tap here to place stars!</span>
            </div>
          )}
        </div>

        <div className="mt-2 text-center text-[9px] font-mono text-indigo-300">
          ✨ Star Map Connection: {activeProfile.constellationStars?.length || 0} / {templatePoints.length} stars connected.
        </div>
      </div>

      {/* Favorite / Offline Story Cards Library */}
      <div className="bg-[#0b0e25] border border-indigo-500/20 p-4 rounded-2xl" id="offline-library-panel">
        <h4 className="text-xs font-bold text-white flex items-center gap-1.5 mb-2.5">
          <BookOpen className="w-3.5 h-3.5 text-rose-400" /> Saved sleep library ({favoriteStories.length})
        </h4>

        {favoriteStories.length === 0 ? (
          <div className="bg-black/30 p-4 rounded-xl border border-dashed border-indigo-950 text-center">
            <Heart className="w-5 h-5 text-zinc-600 mx-auto mb-1" />
            <p className="text-[10px] text-slate-500 font-mono">Offline-saved library empty.</p>
            <p className="text-[9px] text-zinc-500 mt-0.5">Fave stories during active story playback to save them here safely.</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {favoriteStories.map((st) => (
              <div 
                key={st.id} 
                className="bg-slate-950/50 hover:bg-slate-900 border border-white/5 p-2.5 rounded-xl flex items-center justify-between gap-3 group transition"
              >
                <div onClick={() => onPlayStory(st)} className="flex-1 min-w-0 cursor-pointer">
                  <span className="text-xs font-bold text-slate-100 truncate block group-hover:text-amber-200 transition">{st.title}</span>
                  <span className="text-[8px] text-indigo-400 block font-mono mt-0.5">
                    🚀 wish: "{st.wish}" · {st.guardian}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => onPlayStory(st)}
                    className="p-1 text-slate-400 hover:text-white transition cursor-pointer"
                    title="Play Story"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onRemoveFavorite(st.id)}
                    className="p-1 text-zinc-600 hover:text-red-400 transition cursor-pointer"
                    title="Remove from Saved"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
