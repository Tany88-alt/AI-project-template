import React from "react";
import { Lightbulb, Compass, Star, Settings, Award, ArrowUpRight, Zap, Combine, Sparkles } from "lucide-react";

export default function RecommendationBrief() {
  return (
    <div className="bg-[#0e0f1d] border border-white/5 rounded-3xl p-6 md:p-8 space-y-8 select-none shadow-2xl text-slate-200" id="recommendation-brief">
      
      {/* Overview Head */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ffd385] border border-amber-300/20 px-2 py-0.5 rounded bg-amber-400/5">Creative Exploration Brief</span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-teal-400 border border-teal-400/25 px-2 py-0.5 rounded bg-teal-400/5">PRD Matching</span>
        </div>
        <h2 className="text-2xl font-serif font-bold text-white tracking-tight">Design Architecture Comparison</h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
          Bedtime routines represent a uniquely fragile user state—parents are deeply exhausted and children are highly susceptible to visual over-stimulation. Here is an architectural assessment of our three distinct design directions for <strong>Baby Time To Sleep</strong>.
        </p>
      </div>

      {/* Comparisons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="comparison-deck">
        
        {/* Option A Brief card */}
        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4 hover:bg-white/[0.02] transition">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌲</span>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">Concept A: The Dream Cradle</h4>
              <span className="text-[9px] uppercase font-mono text-amber-200 bg-amber-200/10 px-1.5 py-0.5 rounded">Simplicity-First & Calm Utility</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Eliminates all onboarding friction. Designed specifically to reduce parental decision fatigue to zero during active exhaustion.
          </p>
          <ul className="text-[11px] space-y-1.5 text-zinc-300 font-mono">
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">AI Model:</span> Prompt-less auto-generation.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Layout:</span> Immersive central theme bubbles.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Wow Moment:</span> Sleep auto-dims screen immediately on play.</li>
          </ul>
        </div>

        {/* Option B Brief card */}
        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4 hover:bg-white/[0.02] transition">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚙️</span>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">Concept B: Story-Weaver Lab</h4>
              <span className="text-[9px] uppercase font-mono text-indigo-300 bg-indigo-300/10 px-1.5 py-0.5 rounded">Automation-First & Co-Creation</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Empowers parents with deep customizable formulation. Parents input daily events & moral metrics to shape exact AI story elements.
          </p>
          <ul className="text-[11px] space-y-1.5 text-zinc-300 font-mono">
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">AI Model:</span> Collaborative prompt-builder.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Layout:</span> Elegant multi-step wizard cards.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Wow Moment:</span> Graphical waveform audio spectrograph.</li>
          </ul>
        </div>

        {/* Option C Brief card */}
        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4 hover:bg-white/[0.02] transition">
          <div className="flex items-center gap-2">
            <span className="text-xl">🚀</span>
            <div>
              <h4 className="text-sm font-semibold tracking-wide text-white">Concept C: Constellation Quest</h4>
              <span className="text-[9px] uppercase font-mono text-emerald-300 bg-emerald-300/10 px-1.5 py-0.5 rounded">Gamified Sleep Journey</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Leverages playful, non-digital triggers to help the child settle physically before the story, reducing parent bedtime friction.
          </p>
          <ul className="text-[11px] space-y-1.5 text-zinc-300 font-mono">
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">AI Model:</span> Child-led "wish matching" prompts.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Layout:</span> Bedtime map tracker nodes on sky.</li>
            <li className="flex items-start gap-1">✦ <span className="text-slate-400">Wow Moment:</span> Constellation Book logs completed routine stars.</li>
          </ul>
        </div>
      </div>

      {/* Recommended Core Block */}
      <div className="bg-[#10132b] p-6 rounded-2xl border border-indigo-400/25 space-y-4 shadow-[0_0_30px_rgba(30,27,75,0.3)]">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-400/10 text-amber-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-serif font-bold text-white tracking-wide">Design Recommendation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed">
          <div className="space-y-3">
            <p>
              🥇 <strong className="text-white">Why Concept C (Constellation Quest) fits the PRD goals best:</strong>
            </p>
            <p className="text-slate-400">
              Bedtime struggles are rarely about the story alone—they are about the <strong>routine transition</strong>. Concepts A and B focus entirely on the audio player, assuming the child is already lying quietly in bed waiting for the parent's phone. 
            </p>
            <p className="text-slate-400">
              Concept C directly tackles the root customer friction: <strong>the pre-bed routine struggle (from running around to teeth scrubbing to pajama donning)</strong>. By framing routine compliance as "Preparing the space rocket launch", children cooperate with excitement. This significantly reduces parent bedtime workloads well before the audio plays.
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Combine className="w-4 h-4 text-amber-300" /> Synthesizing the Ultimate Bedtime Strategy:
            </p>
            <div className="space-y-2 text-slate-400 font-mono text-[11px]">
              <div className="flex gap-2">
                <span className="text-amber-200">1.</span>
                <span><strong>The Prep-Stage Map (from C)</strong>: Retain the playful pre-bed checklists (brushing teeth/pajamas) to settle child excitement.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-amber-200">2.</span>
                <span><strong>Creative Child "Dream Wishing" (from C)</strong>: Gently invite the child's imagination into the loop without screen hype.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-amber-200">3.</span>
                <span><strong>The Complete "Sleep Auto-Dim" (from A)</strong>: Instantly transition the screen to black/pulsing breathe-guide once audio starts to avoid visual stimulation.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-amber-200">4.</span>
                <span><strong>The Back-of-Napkin Recipe Co-Creator (from B)</strong>: Let advanced parents access character name overlays and daytime moral lessons.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
