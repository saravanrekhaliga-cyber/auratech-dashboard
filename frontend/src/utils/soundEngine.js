// Web Audio API Sound Synthesis Engine
// Synthesizes high-fidelity digital UI sound effects in real time with 0kb loading footprint.

let audioCtx = null;
let isMuted = localStorage.getItem('aura_muted') === 'true';

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const getMuteState = () => isMuted;

export const setMuteState = (state) => {
  isMuted = state;
  localStorage.setItem('aura_muted', state ? 'true' : 'false');
  if (!isMuted) {
    initAudio();
  }
};

export const toggleMute = () => {
  const newState = !isMuted;
  setMuteState(newState);
  return newState;
};

// 1. Hover Sound: A very soft, high-frequency digital tick/chime
export const playHover = () => {
  if (isMuted) return;
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    // Warm soft sine
    osc.type = 'sine';
    
    // Very rapid pitch slide
    const now = audioCtx.currentTime;
    osc.frequency.setValueAtTime(950, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.04);

    // Soft volume envelope
    gain.gain.setValueAtTime(0.012, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

    osc.start(now);
    osc.stop(now + 0.045);
  } catch (e) {
    console.warn('Audio synthesis failed:', e);
  }
};

// 2. Click Sound: A quick, satisfying organic bubble pop / tick
export const playClick = () => {
  if (isMuted) return;
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    // Triangle wave has a nice soft organic wood/bubble pop color
    osc.type = 'triangle';
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    const now = audioCtx.currentTime;
    
    // Rapid downward sweep (pitch pop)
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.06);

    // Rapid volume decay
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.start(now);
    osc.stop(now + 0.08);
  } catch (e) {
    console.warn('Audio synthesis failed:', e);
  }
};

// 3. Theme Change Sweep: A beautiful futuristic synthesis chime
export const playThemeChange = () => {
  if (isMuted) return;
  try {
    initAudio();
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    const gain2 = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain1);
    gain1.connect(audioCtx.destination);

    // Create a beautiful harmony chime
    osc1.type = 'sine';
    osc2.type = 'sine';
    
    filter.type = 'bandpass';
    filter.Q.value = 3.0;

    const now = audioCtx.currentTime;

    // Harmonized frequencies (C5 and G5 sliding to C6 and G6)
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.exponentialRampToValueAtTime(1046.50, now + 0.35); // C6

    osc2.frequency.setValueAtTime(783.99, now); // G5
    osc2.frequency.exponentialRampToValueAtTime(1567.98, now + 0.35); // G6

    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + 0.35);

    gain1.gain.setValueAtTime(0.04, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  } catch (e) {
    console.warn('Audio synthesis failed:', e);
  }
};
