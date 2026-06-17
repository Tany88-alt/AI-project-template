import React, { useState, useEffect } from "react";
import { 
  Sparkles, Moon, Star, Smartphone, HelpCircle, Calendar, Clock, 
  Trash2, UserPlus, Info, Compass, Heart, Award, Shield, RotateCcw, Play 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import DesignC_ConstellationQuest from "./components/DesignC_ConstellationQuest";
import ConstellationBook from "./components/ConstellationBook";
import { ChildProfile, BedtimeStory } from "./types";
import { playPeacefulBell } from "./utils/audio";

const DEFAULT_PROFILES: ChildProfile[] = [
  { 
    id: "1", 
    name: "Timmy", 
    age: 3, 
    avatar: "🦁", 
    color: "bg-amber-400", 
    starPoints: 12, 
    streakCount: 3, 
    sleepMinutes: 40,
    completedDays: ["Mon", "Tue", "Wed"],
    constellationStars: [
      { x: 30, y: 35, id: "1" },
      { x: 50, y: 15, id: "2" }
    ]
  },
  { 
    id: "2", 
    name: "Sofia", 
    age: 6, 
    avatar: "🦄", 
    color: "bg-purple-400", 
    starPoints: 24, 
    streakCount: 5, 
    sleepMinutes: 80,
    completedDays: ["Mon", "Tue", "Thu", "Fri"],
    constellationStars: [
      { x: 30, y: 35, id: "1" },
      { x: 50, y: 15, id: "2" },
      { x: 70, y: 35, id: "3" },
      { x: 50, y: 45, id: "4" }
    ]
  },
  { 
    id: "3", 
    name: "Leo", 
    age: 8, 
    avatar: "🐉", 
    color: "bg-emerald-400", 
    starPoints: 35, 
    streakCount: 7, 
    sleepMinutes: 120,
    completedDays: ["Mon", "Wed", "Thu", "Fri", "Sat", "Sun"],
    constellationStars: [
      { x: 30, y: 35, id: "1" },
      { x: 50, y: 15, id: "2" },
      { x: 70, y: 35, id: "3" },
      { x: 50, y: 45, id: "4" },
      { x: 25, y: 65, id: "5" },
      { x: 50, y: 80, id: "6" },
      { x: 75, y: 65, id: "7" }
    ]
  }
];

export default function App() {
  const [children, setChildren] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem("baby_sleep_profiles");
    return saved ? JSON.parse(saved) : DEFAULT_PROFILES;
  });

  const [activeChildId, setActiveChildId] = useState<string>(() => {
    return children[0]?.id || "1";
  });

  const [favoriteStories, setFavoriteStories] = useState<BedtimeStory[]>(() => {
    const saved = localStorage.getItem("baby_sleep_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [newChildName, setNewChildName] = useState("");
  const [newChildAge, setNewChildAge] = useState(4);
  const [showAddProfile, setShowAddProfile] = useState(false);
  const [showSpecBrief, setShowSpecBrief] = useState(false);
  
  // Interactive trigger to play a story in the simulator directly
  const [storyPlayingTrigger, setStoryPlayingTrigger] = useState<BedtimeStory | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("baby_sleep_profiles", JSON.stringify(children));
  }, [children]);

  useEffect(() => {
    localStorage.setItem("baby_sleep_favorites", JSON.stringify(favoriteStories));
  }, [favoriteStories]);

  const currentChild = children.find(c => c.id === activeChildId) || children[0] || DEFAULT_PROFILES[0];

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;

    const avatars = ["🐼", "🦊", "🐨", "🐳", "🐰", "🦁", "🦄", "🐉"];
    const colors = ["bg-sky-400", "bg-rose-400", "bg-[#ffd875]", "bg-pink-400", "bg-teal-400"];

    const newPrf: ChildProfile = {
      id: Date.now().toString(),
      name: newChildName.trim(),
      age: Number(newChildAge),
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      starPoints: 0,
      streakCount: 0,
      sleepMinutes: 0,
      completedDays: [],
      constellationStars: []
    };

    setChildren([...children, newPrf]);
    setActiveChildId(newPrf.id);
    setNewChildName("");
    setShowAddProfile(false);
    playPeacefulBell(880, 0.2);
  };

  const handleDeleteChild = (id: string) => {
    if (children.length <= 1) return;
    const filter = children.filter(c => c.id !== id);
    setChildren(filter);
    setActiveChildId(filter[0].id);
    playPeacefulBell(330, 0.1);
  };

  // Add stats to child profile
  const handleEarnStars = (count: number) => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        return { ...c, starPoints: c.starPoints + Math.floor(count) };
      }
      return c;
    }));
  };

  const handleIncrementStreak = () => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        return { ...c, streakCount: c.streakCount + 1 };
      }
      return c;
    }));
  };

  const handleAddSleepMinutes = (mins: number) => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        return { ...c, sleepMinutes: c.sleepMinutes + mins };
      }
      return c;
    }));
  };

  const handleCompleteDay = (day: string) => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        const days = c.completedDays || [];
        if (!days.includes(day)) {
          return { ...c, completedDays: [...days, day] };
        }
      }
      return c;
    }));
  };

  const handleUnlockNewConstellationStar = () => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        // Place a random beautiful coordinate in the celestial book
        const rx = 15 + Math.floor(Math.random() * 70);
        const ry = 15 + Math.floor(Math.random() * 70);
        return {
          ...c,
          constellationStars: [...c.constellationStars, { x: rx, y: ry, id: Date.now().toString() }]
        };
      }
      return c;
    }));
  };

  // Favorite Story callbacks
  const handleAddFavorite = (story: BedtimeStory) => {
    setFavoriteStories(prev => {
      if (prev.some(st => st.id === story.id || st.wish === story.wish)) return prev;
      return [...prev, { ...story, isFavorite: true }];
    });
  };

  const handleRemoveFavorite = (id: string) => {
    setFavoriteStories(prev => prev.filter(st => st.id !== id));
  };

  // Triggers offline replay inside simulator
  const handlePlayStoryInSimulator = (story: BedtimeStory) => {
    setStoryPlayingTrigger(story);
    playPeacefulBell(659.25, 0.2);
  };

  // Coordinate stargaze plotting manually
  const handleAddStarToConstellation = (x: number, y: number) => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        return {
          ...c,
          constellationStars: [...c.constellationStars, { x, y, id: Date.now().toString() }]
        };
      }
      return c;
    }));
  };

  const handleResetConstellation = () => {
    setChildren(prev => prev.map(c => {
      if (c.id === activeChildId) {
        return { ...c, constellationStars: [] };
      }
      return c;
    }));
  };

  return (
    <div className="min-h-screen bg-[#03040b] text-[#cbd5e1] font-sans pb-12 relative overflow-x-hidden" id="design-explorer-app">
      
      {/* Deep Space Background Glow Orbs */}
      <div className="absolute top-[-250px] left-[-150px] w-[600px] h-[600px] rounded-full bg-indigo-900/15 blur-[150px] pointer-events-none" />
      <div className="absolute top-[25%] right-[-150px] w-[500px] h-[500px] rounded-full bg-violet-900/10 blur-[150px] pointer-events-none" />

      {/* Main Header navigation */}
      <header className="border-b border-indigo-950/60 bg-black/40 backdrop-blur-md sticky top-0 z-40 select-none px-6 py-4" id="global-header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-300 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Moon className="w-5 h-5 text-[#03040b] fill-[#03040b]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-wide text-white">Baby Time To Sleep</h1>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-400/20 font-bold uppercase tracking-wider font-mono">
                  Concept C prototype
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Real-time server-side Gemini storytelling & gamified routine tracker</p>
            </div>
          </div>

          {/* Child account selectors */}
          <div className="flex items-center gap-3 bg-[#0d0f1b]/90 border border-indigo-500/15 p-1.5 rounded-2xl">
            <span className="text-[10px] uppercase font-mono text-indigo-300 px-3 hidden md:inline font-bold">Active Sleeper:</span>
            <div className="flex -space-x-1">
              {children.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => { setActiveChildId(ch.id); playPeacefulBell(440, 0.1); }}
                  className={`w-8 h-8 rounded-full border-2 transition flex items-center justify-center text-sm relative cursor-pointer group ${
                    activeChildId === ch.id ? "border-amber-300 scale-110 z-10" : "border-slate-800 hover:border-slate-600"
                  }`}
                  id={`profile-selector-${ch.id}`}
                  title={`${ch.name} (Age ${ch.age})`}
                >
                  <span>{ch.avatar}</span>
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-slate-950 border border-white/10 rounded-full text-[8px] flex items-center justify-center font-black text-slate-300 font-mono">
                    {ch.age}
                  </span>
                </button>
              ))}
            </div>

            <button 
              onClick={() => { setShowAddProfile(!showAddProfile); playPeacefulBell(440, 0.1); }}
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/15 transition cursor-pointer"
              title="Add New Child Profile"
            >
              <UserPlus className="w-3.5 h-3.5 text-amber-200" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="max-w-7xl mx-auto px-6 py-6 space-y-8">
        
        {/* Profile Creation Slider */}
        <AnimatePresence>
          {showAddProfile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <form onSubmit={handleAddChild} className="bg-[#0b0c16]/90 border border-indigo-500/25 p-5 rounded-3xl flex flex-col sm:flex-row items-end gap-4 max-w-2xl shadow-2xl">
                <div className="flex-1 space-y-1.5 w-full">
                  <label className="text-xs text-indigo-300 font-bold uppercase tracking-wider block">Child's Sleep Profile Name</label>
                  <input 
                    type="text" 
                    value={newChildName}
                    onChange={(e) => setNewChildName(e.target.value)}
                    placeholder="E.g., Leo, Emily, Jack..."
                    className="w-full text-xs bg-[#111222] border border-white/10 p-2.5 rounded-xl text-white outline-none focus:border-amber-300"
                    maxLength={14}
                    required
                  />
                </div>
                <div className="w-32 space-y-1.5">
                  <label className="text-xs text-indigo-300 font-bold uppercase tracking-wider block">Age Range (Yrs)</label>
                  <input 
                    type="number" 
                    min={2} 
                    max={12} 
                    value={newChildAge}
                    onChange={(e) => setNewChildAge(Number(e.target.value))}
                    className="w-full text-xs bg-[#111222] border border-white/10 p-2.5 rounded-xl text-white outline-none focus:border-amber-300"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button 
                    type="submit" 
                    className="bg-amber-300 hover:bg-amber-200 text-[#03040b] font-black text-xs px-5 py-3 rounded-xl cursor-pointer transition shadow"
                  >
                    Create & Select
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowAddProfile(false)}
                    className="text-xs text-zinc-500 hover:text-zinc-300 px-3 py-3"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Informational Spec Panel / Toggle bar */}
        <div className="flex items-center justify-between bg-indigo-950/20 border border-indigo-950 p-3 rounded-2xl">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-200" />
            <span className="text-xs text-slate-300 font-medium">Currently viewing the complete champion prototype built under **Design C: Constellation Quest** specifications.</span>
          </div>

          <button
            onClick={() => { setShowSpecBrief(!showSpecBrief); playPeacefulBell(523, 0.1); }}
            className="text-[10px] uppercase font-mono font-bold bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 px-3 py-1.5 rounded-xl border border-indigo-500/25 transition cursor-pointer"
          >
            {showSpecBrief ? "Hide Tech Specifications" : "View Spec Sheet"}
          </button>
        </div>

        {/* Tech Spec Sheet Details */}
        <AnimatePresence>
          {showSpecBrief && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-[#0b1029] border border-indigo-500/30 p-6 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6 shadow-2xl">
                <div className="space-y-2">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#ffdf9e] font-black">Architecture Core</span>
                  <h4 className="text-sm font-bold text-white">Full-Stack Server Generation</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Leverages a custom Node.js Express server to securely queries Gemini 3.5 Flash using the modern `@google/genai` SDK. Story scripts are parsed dynamically for breathing synchronization guides.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-teal-300 font-black">Sound Engine</span>
                  <h4 className="text-sm font-bold text-white">Web Audio Synthesizer</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Synthesizes delta sleep waves, soft drone hums, and gentle twilight bells directly in the browser via low-pass Web Audio oscillators. Prevents bulky file loading and retains complete offline comfort.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-indigo-300 font-black">UX Target</span>
                  <h4 className="text-sm font-bold text-white">Zero-Stimulation Dimming</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Equipped with custom volume mixers, narration speed controllers, and a dark screen curtain that dims the screen to 99% black so kids drift to sleep naturally.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Play Space split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Phone Frame Simulator Shell (taking 5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-2 flex items-center gap-1.5 select-none">
              <Smartphone className="w-4 h-4" /> Interactive Bedtime Screen Simulator
            </span>

            {/* Simulated Phone Shell */}
            <div className="w-full max-w-[360px] border-8 border-slate-900 rounded-[38px] shadow-2xl relative bg-[#010206] ring-4 ring-indigo-500/5 select-none" id="device-shell">
              
              {/* Top speaker dynamic notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-24 bg-slate-900 rounded-b-xl z-40 flex items-center justify-center">
                <div className="w-8 h-1 bg-zinc-800 rounded-full" />
              </div>

              {/* Component screen */}
              <div className="p-1 rounded-[30px] overflow-hidden">
                <DesignC_ConstellationQuest
                  activeProfile={currentChild}
                  favoriteStories={favoriteStories}
                  onAddFavorite={handleAddFavorite}
                  onRemoveFavorite={handleRemoveFavorite}
                  onEarnStars={handleEarnStars}
                  onIncrementStreak={handleIncrementStreak}
                  onChangeProfile={setActiveChildId}
                  onAddSleepMinutes={handleAddSleepMinutes}
                  onCompleteDay={handleCompleteDay}
                  onUnlockNewConstellationStar={handleUnlockNewConstellationStar}
                  selectedStoryToPlay={storyPlayingTrigger}
                  onStoryFinishedPlaying={() => setStoryPlayingTrigger(null)}
                />
              </div>

            </div>

            {/* Quick Action Delete Profile Helper */}
            {children.length > 1 && (
              <button
                onClick={() => { handleDeleteChild(activeChildId); }}
                className="text-[10px] text-zinc-600 hover:text-red-400 flex items-center gap-1 font-mono mt-4 transition cursor-pointer"
                title="Remove Selected Profile"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete Active Sleep Profile ({currentChild.name})
              </button>
            )}
          </div>

          {/* RIGHT: Parents Dashboard & Constellation Booklet Tracker (taking 7 cols) */}
          <div className="lg:col-span-7">
            <ConstellationBook
              activeProfile={currentChild}
              favoriteStories={favoriteStories}
              onPlayStory={handlePlayStoryInSimulator}
              onRemoveFavorite={handleRemoveFavorite}
              onAddStarToConstellation={handleAddStarToConstellation}
              onResetConstellation={handleResetConstellation}
            />
          </div>

        </div>

      </main>

      {/* Global Sandbox Footer */}
      <footer className="border-t border-indigo-950/60 py-8 text-center text-xs text-slate-500 space-y-1 select-none">
        <p>Baby Time To Sleep • Champion interactive prototype complying to P0/P1 of the Product Design Brief.</p>
        <p className="font-mono text-[9.5px] text-indigo-500/60 font-medium">Full Stack Express app • Web Audio Wave Generator • Gemini-3.5-Flash integration</p>
      </footer>

    </div>
  );
}
