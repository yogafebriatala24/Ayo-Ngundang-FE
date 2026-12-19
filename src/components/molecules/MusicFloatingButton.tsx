"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

interface MusicFloatingButtonProps {
  musicUrl?: string | null;
  musicTitle?: string | null;
  cultureKey: "jawa" | "sunda" | "bali";
  accentHex: string;
  isOpen: boolean;
  autoPlayTrigger: boolean;
}

export function MusicFloatingButton({
  musicUrl,
  musicTitle,
  cultureKey,
  accentHex,
  isOpen,
  autoPlayTrigger,
}: MusicFloatingButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopSynth = () => {
    if (synthTimerRef.current) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const startSynth = () => {
    stopSynth();
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    // Javanese Pelog, Sundanese Degung, or Balinese Rindik pentatonic frequencies
    const scale =
      cultureKey === "sunda"
        ? [293.66, 329.63, 392.0, 440.0, 523.25, 587.33]
        : cultureKey === "bali"
          ? [329.63, 349.23, 440.0, 493.88, 659.25]
          : [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

    let step = 0;
    const playTone = () => {
      if (!audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime;
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = cultureKey === "sunda" ? "sine" : "triangle";
      osc.frequency.setValueAtTime(scale[step % scale.length], now);
      step += (step % 3) + 1;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    };

    playTone();
    synthTimerRef.current = window.setInterval(playTone, 1100);
  };

  useEffect(() => {
    if (autoPlayTrigger && isOpen && !isPlaying) {
      if (musicUrl && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            startSynth();
            setIsPlaying(true);
          });
      } else {
        startSynth();
        setIsPlaying(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlayTrigger, isOpen]);

  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      stopSynth();
      if (audioEl) {
        audioEl.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      stopSynth();
      setIsPlaying(false);
    } else {
      if (musicUrl && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            startSynth();
            setIsPlaying(true);
          });
      } else {
        startSynth();
        setIsPlaying(true);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40">
      {musicUrl && <audio ref={audioRef} src={musicUrl} loop />}
      <button
        type="button"
        onClick={togglePlay}
        title={musicTitle || "Putar / Jeda Musik"}
        aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
        className="group flex items-center gap-2 rounded-full border bg-black/70 px-3.5 py-2.5 text-xs text-white backdrop-blur-md shadow-xl transition hover:scale-105 active:scale-95"
        style={{ borderColor: `${accentHex}70` }}
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-black ${
            isPlaying ? "animate-pulse" : ""
          }`}
          style={{ backgroundColor: accentHex }}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </span>
        <span className="hidden sm:inline max-w-[140px] truncate text-[11px] text-stone-200">
          <Volume2 className="inline h-3 w-3 mr-1" style={{ color: accentHex }} />
          {musicTitle ||
            (cultureKey === "sunda"
              ? "Degung Sunda"
              : cultureKey === "bali"
                ? "Rindik Bali"
                : "Gending Jawa")}
        </span>
      </button>
    </div>
  );
}
