import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReleaseTrack } from '../data/studioData';
import { assetUrl } from '../utils/assetUrl';

const BAR_COUNT = 26;

/**
 * Dual-mode studio audio player:
 * 1) Plays real MP3 masters via HTMLAudioElement (e.g. Shine & Glow)
 * 2) Synthesizes full-volume, rich multi-layered 16th-note studio grooves via Web Audio API
 *    with DynamicsCompressor + live 26-band FFT spectrum for logo/scrubber animation.
 */
export function useAudioPlayer() {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [progressRatio, setProgressRatio] = useState<Record<string, number>>({
    'shine-and-glow': 0,
    naari: 0,
    'mera-humraaz': 0,
    'obsidian-pulse': 0.35,
    'mercer-street': 0.27,
    'monolith-iii': 0.48,
    'silver-static': 0.17,
  });
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [spectrum, setSpectrum] = useState<readonly number[]>(() =>
    Array.from({ length: BAR_COUNT }, () => 0),
  );

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioSourceConnectedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const rafRef = useRef<number | null>(null);
  const stepIntervalRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  const ensureAudioContext = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;

    if (!analyserRef.current || !masterGainRef.current) {
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.76;

      compressor.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      masterGainRef.current = masterGain;
      analyserRef.current = analyser;
    }

    if (!noiseBufferRef.current) {
      const len = Math.floor(ctx.sampleRate * 0.25);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = Math.random() * 2 - 1;
      }
      noiseBufferRef.current = buf;
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return { ctx, analyser: analyserRef.current, masterOut: masterGainRef.current };
  }, [volume]);

  const setVolume = useCallback((nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setVolumeState(clamped);
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(clamped, audioCtxRef.current.currentTime);
    }
    if (audioElRef.current) {
      audioElRef.current.volume = clamped;
    }
  }, []);

  const stopSpectrumLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setSpectrum(Array.from({ length: BAR_COUNT }, () => 0));
  }, []);

  const startSpectrumLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    const freqBins = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    const tick = () => {
      if (analyserRef.current && freqBins) {
        analyserRef.current.getByteFrequencyData(freqBins);
        const next = Array.from({ length: BAR_COUNT }, (_, idx) => {
          const binIndex = Math.min(
            freqBins.length - 1,
            1 + Math.floor((idx / BAR_COUNT) * 32),
          );
          return Math.min(1, freqBins[binIndex] / 195);
        });
        setSpectrum(next);
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const stopAllPlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (stepIntervalRef.current !== null) {
      window.clearInterval(stepIntervalRef.current);
      stepIntervalRef.current = null;
    }
    if (tickIntervalRef.current !== null) {
      window.clearInterval(tickIntervalRef.current);
      tickIntervalRef.current = null;
    }
    stopSpectrumLoop();
  }, [stopSpectrumLoop]);

  const playDrumHit = useCallback(
    (
      ctx: AudioContext,
      dest: AudioNode,
      kind: 'kick' | 'snare' | 'hat',
      level = 0.6,
    ) => {
      const now = ctx.currentTime;
      if (kind === 'kick') {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(155, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
        g.gain.setValueAtTime(level, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(g).connect(dest);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (kind === 'snare' && noiseBufferRef.current) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.setValueAtTime(1900, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(level * 0.65, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        src.connect(hp).connect(g).connect(dest);
        src.start(now);
        src.stop(now + 0.17);

        const body = ctx.createOscillator();
        const bg = ctx.createGain();
        body.type = 'triangle';
        body.frequency.setValueAtTime(185, now);
        body.frequency.exponentialRampToValueAtTime(110, now + 0.08);
        bg.gain.setValueAtTime(level * 0.5, now);
        bg.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        body.connect(bg).connect(dest);
        body.start(now);
        body.stop(now + 0.11);
      } else if (kind === 'hat' && noiseBufferRef.current) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBufferRef.current;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(6800, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(level * 0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        src.connect(hp).connect(g).connect(dest);
        src.start(now);
        src.stop(now + 0.07);
      }
    },
    [],
  );

  const playSynthVoice = useCallback(
    (
      ctx: AudioContext,
      dest: AudioNode,
      freq: number,
      type: OscillatorType,
      duration: number,
      level: number,
      cutoff = 2400,
    ) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(240, cutoff * 0.28), now + duration);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(level, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(filter).connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [],
  );

  const triggerStepSound = useCallback(
    (
      ctx: AudioContext,
      dest: AudioNode,
      preset: ReleaseTrack['synthPreset'],
      step: number,
    ) => {
      const s = step % 16;

      if (preset === 'electronic') {
        // Driving 4-on-the-floor kick, offbeat hats, punchy F#m saw bass + lead arp
        if (s % 4 === 0) playDrumHit(ctx, dest, 'kick', 0.85);
        if (s % 4 === 2) playDrumHit(ctx, dest, 'hat', 0.55);
        if (s === 4 || s === 12) playDrumHit(ctx, dest, 'snare', 0.55);

        const bassNotes = [92.5, 92.5, 110.0, 82.41]; // F#2, A2, E2
        if (s % 2 === 0) {
          const bFreq = bassNotes[Math.floor(step / 8) % bassNotes.length];
          playSynthVoice(ctx, dest, bFreq, 'sawtooth', 0.19, 0.45, 1300);
          playSynthVoice(ctx, dest, bFreq * 2, 'triangle', 0.16, 0.22, 1800);
        }
        const arpNotes = [369.99, 440.0, 554.37, 659.25, 554.37, 440.0, 493.88, 369.99];
        playSynthVoice(ctx, dest, arpNotes[step % arpNotes.length], 'sawtooth', 0.14, 0.22, 3200);
      } else if (preset === 'hiphop') {
        // Crisp 92 BPM Boom-Bap/Trap groove with audible 808 harmonics + Cm electric piano
        if (s === 0 || s === 6 || s === 10) playDrumHit(ctx, dest, 'kick', 0.9);
        if (s === 4 || s === 12) playDrumHit(ctx, dest, 'snare', 0.72);
        if (s % 2 === 0 || s === 15) playDrumHit(ctx, dest, 'hat', 0.48);

        if (s === 0 || s === 6 || s === 10) {
          const bass = s === 10 ? 116.54 : 130.81; // Bb2 / C3 audible on all speakers
          playSynthVoice(ctx, dest, bass, 'triangle', 0.34, 0.55, 900);
          playSynthVoice(ctx, dest, bass * 0.5, 'sine', 0.36, 0.65, 420);
        }
        if (s === 0 || s === 8) {
          const chord =
            Math.floor(step / 16) % 2 === 0
              ? [261.63, 311.13, 392.0, 466.16] // Cm7
              : [233.08, 293.66, 349.23, 466.16]; // Bbmaj
          chord.forEach((f) => playSynthVoice(ctx, dest, f, 'triangle', 0.48, 0.22, 2200));
        }
        const lead = [523.25, 0, 622.25, 587.33, 0, 466.16, 392.0, 0];
        const lNote = lead[s % lead.length];
        if (lNote > 0 && s % 2 === 1) {
          playSynthVoice(ctx, dest, lNote, 'sine', 0.22, 0.24, 3000);
        }
      } else if (preset === 'cinematic') {
        // Lush D minor orchestral pulse + resonant Steinway-style melody
        if (s === 0 || s === 8) {
          const roots = [146.83, 130.81, 116.54, 130.81]; // Dm, C, Bb, C
          const root = roots[Math.floor(step / 16) % roots.length];
          playSynthVoice(ctx, dest, root, 'sawtooth', 0.72, 0.32, 1100);
          playSynthVoice(ctx, dest, root * 1.5, 'triangle', 0.72, 0.24, 1600);
          playDrumHit(ctx, dest, 'kick', 0.75);
        }
        if (s === 4 || s === 12) playDrumHit(ctx, dest, 'hat', 0.35);

        const melody = [293.66, 349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 349.23];
        if (s % 2 === 0) {
          playSynthVoice(ctx, dest, melody[(step / 2) % melody.length], 'triangle', 0.38, 0.36, 2800);
        }
      } else {
        // Bright Pop A Major synth chord pulse + groove
        if (s % 4 === 0) playDrumHit(ctx, dest, 'kick', 0.8);
        if (s === 4 || s === 12) playDrumHit(ctx, dest, 'snare', 0.65);
        if (s % 2 === 1) playDrumHit(ctx, dest, 'hat', 0.45);

        const chords = [
          [220.0, 277.18, 329.63, 440.0], // A
          [164.81, 246.94, 329.63, 415.3], // E
          [185.0, 277.18, 369.99, 440.0], // F#m
          [146.83, 220.0, 293.66, 369.99], // D
        ];
        if (s === 0 || s === 6 || s === 12) {
          const chord = chords[Math.floor(step / 16) % chords.length];
          chord.forEach((f) => playSynthVoice(ctx, dest, f, 'triangle', 0.28, 0.22, 2600));
        }
        const popBass = [110.0, 82.41, 92.5, 73.42];
        if (s % 2 === 0) {
          playSynthVoice(ctx, dest, popBass[Math.floor(step / 16) % popBass.length], 'sawtooth', 0.18, 0.36, 1200);
        }
      }
    },
    [playDrumHit, playSynthVoice],
  );

  const startTrack = useCallback(
    (track: ReleaseTrack) => {
      stopAllPlayback();
      setActiveTrackId(track.id);
      setIsPlaying(true);

      const { ctx, analyser, masterOut } = ensureAudioContext();

      if (track.audioUrl) {
        if (!audioElRef.current) {
          audioElRef.current = new Audio();
          audioElRef.current.crossOrigin = 'anonymous';
        }
        const audio = audioElRef.current;
        audio.volume = volume;

        if (!audioSourceConnectedRef.current) {
          try {
            const source = ctx.createMediaElementSource(audio);
            source.connect(analyser);
            audioSourceConnectedRef.current = true;
          } catch {
            // Plays directly via HTMLAudioElement if MediaElementSource cannot attach
          }
        }

        if (audio.getAttribute('data-track-id') !== track.id) {
          audio.src = assetUrl(track.audioUrl);
          audio.setAttribute('data-track-id', track.id);
          audio.load();
        }

        audio.onloadedmetadata = () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDurations((prev) => ({ ...prev, [track.id]: audio.duration }));
          }
        };

        audio.ontimeupdate = () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setProgressRatio((prev) => ({
              ...prev,
              [track.id]: audio.currentTime / audio.duration,
            }));
          }
        };

        audio.onended = () => {
          setIsPlaying(false);
          stopSpectrumLoop();
          setProgressRatio((prev) => ({ ...prev, [track.id]: 0 }));
        };

        const resumeRatio = progressRatio[track.id] ?? 0;
        if (Number.isFinite(audio.duration) && audio.duration > 0 && resumeRatio > 0) {
          audio.currentTime = resumeRatio * audio.duration;
        }

        void audio.play();
        startSpectrumLoop();
        return;
      }

      // 16th-note clock for crisp, energetic studio synth grooves
      let step = 0;
      const stepMs = Math.round((60 / track.bpm / 4) * 1000);
      triggerStepSound(ctx, masterOut, track.synthPreset, step++);
      startSpectrumLoop();

      stepIntervalRef.current = window.setInterval(() => {
        if (audioCtxRef.current && masterGainRef.current) {
          triggerStepSound(
            audioCtxRef.current,
            masterGainRef.current,
            track.synthPreset,
            step++,
          );
        }
      }, stepMs);

      tickIntervalRef.current = window.setInterval(() => {
        setProgressRatio((prev) => {
          const current = prev[track.id] ?? 0;
          const next = current + 0.25 / track.durationSec;
          return {
            ...prev,
            [track.id]: next >= 1 ? 0 : next,
          };
        });
      }, 250);
    },
    [
      ensureAudioContext,
      progressRatio,
      startSpectrumLoop,
      stopAllPlayback,
      stopSpectrumLoop,
      triggerStepSound,
      volume,
    ],
  );

  const toggleTrack = useCallback(
    (track: ReleaseTrack) => {
      if (activeTrackId === track.id && isPlaying) {
        stopAllPlayback();
        setIsPlaying(false);
        return;
      }
      startTrack(track);
    },
    [activeTrackId, isPlaying, startTrack, stopAllPlayback],
  );

  const seekTrack = useCallback((track: ReleaseTrack, ratio: number) => {
    const clamped = Math.max(0.01, Math.min(0.99, ratio));
    setProgressRatio((prev) => ({ ...prev, [track.id]: clamped }));
    if (
      track.audioUrl &&
      audioElRef.current &&
      audioElRef.current.getAttribute('data-track-id') === track.id &&
      Number.isFinite(audioElRef.current.duration) &&
      audioElRef.current.duration > 0
    ) {
      audioElRef.current.currentTime = clamped * audioElRef.current.duration;
    }
  }, []);

  const stopCompletely = useCallback(() => {
    stopAllPlayback();
    setIsPlaying(false);
    setActiveTrackId(null);
  }, [stopAllPlayback]);

  useEffect(() => {
    return () => {
      stopAllPlayback();
      if (audioElRef.current) {
        audioElRef.current.src = '';
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, [stopAllPlayback]);

  return {
    activeTrackId,
    isPlaying,
    volume,
    progressRatio,
    durations,
    spectrum,
    setVolume,
    toggleTrack,
    seekTrack,
    stopCompletely,
  } as const;
}

export function formatTimecode(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
