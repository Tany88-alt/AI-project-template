// Web Audio API Ambient Synthesizer and Voice Narration helper
let audioCtx: AudioContext | null = null;
let droneOsc: OscillatorNode | null = null;
let drumOsc: OscillatorNode | null = null;
let filterNode: BiquadFilterNode | null = null;
let ambientGainNode: GainNode | null = null;
let synthesizerInterval: NodeJS.Timeout | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Low frequency ambient drone synthesis
export function playAmbientBackground(type: "soft-drone" | "space-lullaby" | "delta-waves" | "none", volume: number = 0.5) {
  try {
    stopAmbientBackground();
    if (type === "none") return;

    const ctx = getAudioContext();
    ambientGainNode = ctx.createGain();
    ambientGainNode.gain.setValueAtTime(volume * 0.15, ctx.currentTime);

    filterNode = ctx.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.setValueAtTime(150, ctx.currentTime);

    // Deep drone carrier
    droneOsc = ctx.createOscillator();
    droneOsc.type = "sine";
    
    if (type === "soft-drone") {
      droneOsc.frequency.setValueAtTime(75, ctx.currentTime); // Deep hum
    } else if (type === "delta-waves") {
      droneOsc.frequency.setValueAtTime(60, ctx.currentTime); // Relaxing sleep frequency
      // Add stereo-like modulation
      const modulator = ctx.createOscillator();
      modulator.frequency.setValueAtTime(4, ctx.currentTime); // 4Hz delta difference
      const modGain = ctx.createGain();
      modGain.gain.setValueAtTime(3, ctx.currentTime);
      modulator.connect(modGain);
      modGain.connect(droneOsc.frequency);
      modulator.start();
    } else if (type === "space-lullaby") {
      droneOsc.frequency.setValueAtTime(90, ctx.currentTime);
    }

    droneOsc.connect(filterNode);
    filterNode.connect(ambientGainNode);
    ambientGainNode.connect(ctx.destination);
    droneOsc.start();

    // Rhythmic peaceful twinkle chimes for Space Lullaby
    if (type === "space-lullaby") {
      synthesizerInterval = setInterval(() => {
        if (!ctx || ctx.state === "suspended") return;
        playPeacefulBell(220 + Math.random() * 300, 0.05);
      }, 5000);
    }
  } catch (err) {
    console.warn("Audio synthesis was blocked or failed", err);
  }
}

export function playPeacefulBell(freq: number = 293.66, vol: number = 0.1) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(vol * 0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 3);
  } catch (e) {
    // block warning
  }
}

export function setAmbientVolume(vol: number) {
  if (ambientGainNode && audioCtx) {
    ambientGainNode.gain.setValueAtTime(vol * 0.15, audioCtx.currentTime);
  }
}

export function stopAmbientBackground() {
  if (synthesizerInterval) {
    clearInterval(synthesizerInterval);
    synthesizerInterval = null;
  }
  try {
    if (droneOsc) {
      droneOsc.stop();
      droneOsc.disconnect();
      droneOsc = null;
    }
    if (drumOsc) {
      drumOsc.stop();
      drumOsc.disconnect();
      drumOsc = null;
    }
    if (filterNode) {
      filterNode.disconnect();
      filterNode = null;
    }
    if (ambientGainNode) {
      ambientGainNode.disconnect();
      ambientGainNode = null;
    }
  } catch (e) {
    // Ignore context already stopped errors
  }
}

// Speech Synthesis controls
let activeUtterance: SpeechSynthesisUtterance | null = null;

export function speakNarrator(
  text: string,
  rate: number = 0.65, // super soothing slow
  pitch: number = 0.85, // soft low pitch
  volume: number = 1.0,
  onBoundary: (charIndex: number) => void,
  onEnd: () => void
) {
  stopSpeaking();
  if (!window.speechSynthesis) {
    onEnd();
    return;
  }

  // Pre-clean text lines of formatting
  const sanitized = text.replace(/\[.*?\]/g, "").trim();

  activeUtterance = new SpeechSynthesisUtterance(sanitized);
  activeUtterance.rate = rate;
  activeUtterance.pitch = pitch;
  activeUtterance.volume = volume;

  // Find a whisper/soft voice if available
  const voices = window.speechSynthesis.getVoices();
  const naturalVoice = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google")) || 
                     voices.find(v => v.lang.startsWith("en") && v.name.includes("Natural")) || 
                     voices.find(v => v.lang.startsWith("en"));
  if (naturalVoice) {
    activeUtterance.voice = naturalVoice;
  }

  activeUtterance.onboundary = (event) => {
    if (event.name === "word") {
      onBoundary(event.charIndex);
    }
  };

  activeUtterance.onend = () => {
    activeUtterance = null;
    onEnd();
  };

  activeUtterance.onerror = (e) => {
    console.warn("Speech synthesis error", e);
    activeUtterance = null;
    onEnd();
  };

  window.speechSynthesis.speak(activeUtterance);
}

export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
}
