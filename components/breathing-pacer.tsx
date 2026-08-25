"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { Button } from "./ui/button";

export type BreathingMode = "4-7-8" | "box" | "pranayama" | "calm";

interface BreathingPacerProps {
  initialMode?: BreathingMode;
  onComplete?: () => void;
  className?: string;
}

export function BreathingPacer({
  initialMode = "4-7-8",
  onComplete: _onComplete,
  className = "",
}: BreathingPacerProps) {
  const [mode, setMode] = useState<BreathingMode>(initialMode);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Rest">(
    "Inhale"
  );
  const [countdown, setCountdown] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const modeConfig = useMemo(() => {
    switch (mode) {
      case "pranayama":
        return {
          name: "Sama Vritti Pranayama (प्राणायाम)",
          description:
            "Traditional yogic balanced breath for mental equilibrium and focus",
          phases: [
            {
              name: "Inhale" as const,
              duration: 4,
              label: "Purak: Deep nostril inhale",
            },
            {
              name: "Hold" as const,
              duration: 4,
              label: "Antar Kumbhaka: Gentle retention",
            },
            {
              name: "Exhale" as const,
              duration: 4,
              label: "Rechak: Smooth slow exhale",
            },
            {
              name: "Rest" as const,
              duration: 4,
              label: "Bahya Kumbhaka: Peaceful stillness",
            },
          ],
        };
      case "4-7-8":
        return {
          name: "4-7-8 Relaxing Breath",
          description: "Calms the nervous system & reduces acute anxiety",
          phases: [
            {
              name: "Inhale" as const,
              duration: 4,
              label: "Breathe in through nose",
            },
            { name: "Hold" as const, duration: 7, label: "Hold breath gently" },
            {
              name: "Exhale" as const,
              duration: 8,
              label: "Exhale fully through mouth",
            },
          ],
        };
      case "box":
        return {
          name: "Box Breathing (4-4-4-4)",
          description:
            "Stabilizes autonomic regulation and clears mental overwhelm",
          phases: [
            { name: "Inhale" as const, duration: 4, label: "Inhale smoothly" },
            { name: "Hold" as const, duration: 4, label: "Hold breath" },
            { name: "Exhale" as const, duration: 4, label: "Exhale slowly" },
            { name: "Rest" as const, duration: 4, label: "Hold empty lungs" },
          ],
        };
      case "calm":
      default:
        return {
          name: "Deep Calm (5-5)",
          description: "Steady coherent breathing for relaxation",
          phases: [
            {
              name: "Inhale" as const,
              duration: 5,
              label: "Slow gentle inhale",
            },
            {
              name: "Exhale" as const,
              duration: 5,
              label: "Long soothing exhale",
            },
          ],
        };
    }
  }, [mode]);

  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);

  // Timer loop
  useEffect(() => {
    if (!isActive) return;

    const currentPhase = modeConfig.phases[currentPhaseIndex];
    setPhase(currentPhase.name);
    setCountdown(currentPhase.duration);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Advance phase
          const nextIndex = (currentPhaseIndex + 1) % modeConfig.phases.length;
          if (nextIndex === 0) {
            setCyclesCompleted((c) => c + 1);
          }
          setCurrentPhaseIndex(nextIndex);
          return modeConfig.phases[nextIndex].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, currentPhaseIndex, modeConfig]);

  const handleReset = () => {
    setIsActive(false);
    setCurrentPhaseIndex(0);
    setPhase(modeConfig.phases[0].name);
    setCountdown(modeConfig.phases[0].duration);
    setCyclesCompleted(0);
  };

  // Determine scale and color of 3D orb based on phase
  const orbScale =
    phase === "Inhale"
      ? 1.35
      : phase === "Hold"
        ? 1.35
        : phase === "Exhale"
          ? 0.75
          : 0.75;

  const getPhaseInstruction = () => {
    const current = modeConfig.phases[currentPhaseIndex];
    return current ? current.label : "Breathe";
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-emerald-950/20 via-background to-teal-950/20 p-6 shadow-2xl backdrop-blur-md ${className}`}
    >
      {/* Background ambient lighting */}
      <div className="-top-24 pointer-events-none absolute size-72 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/20" />
      <div className="-bottom-24 pointer-events-none absolute size-72 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/20" />

      {/* Header & Mode Controls */}
      <div className="z-10 flex w-full flex-wrap items-center justify-between gap-3 border-border/40 border-b pb-4">
        <div>
          <h3 className="font-semibold text-foreground text-lg">
            {modeConfig.name}
          </h3>
          <p className="text-muted-foreground text-xs">
            {modeConfig.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-muted/60 p-1">
          {(["4-7-8", "box", "pranayama", "calm"] as BreathingMode[]).map(
            (m) => (
              <button
                className={`rounded-lg px-2.5 py-1 font-medium text-xs transition-all ${
                  mode === m
                    ? "bg-emerald-600 text-white shadow-sm dark:bg-emerald-500"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                key={m}
                onClick={() => {
                  setMode(m);
                  setIsActive(false);
                  setCurrentPhaseIndex(0);
                  setCyclesCompleted(0);
                }}
                type="button"
              >
                {m === "pranayama" ? "प्राणायाम" : m.toUpperCase()}
              </button>
            )
          )}
        </div>
      </div>

      {/* 3D Breathing Orb Canvas */}
      <div className="relative my-10 flex size-64 items-center justify-center">
        {/* Expanding ambient ripples */}
        <AnimatePresence>
          {isActive && (
            <>
              <motion.div
                animate={{
                  scale: phase === "Inhale" ? [1, 1.6] : [1.4, 0.9],
                  opacity: phase === "Inhale" ? [0.4, 0] : [0.3, 0],
                }}
                className="absolute size-56 rounded-full border border-emerald-400/40"
                key="ripple-1"
                transition={{
                  duration: modeConfig.phases[currentPhaseIndex]?.duration || 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                animate={{
                  scale: phase === "Inhale" ? [1, 1.9] : [1.6, 0.8],
                  opacity: phase === "Inhale" ? [0.25, 0] : [0.2, 0],
                }}
                className="absolute size-56 rounded-full border border-teal-400/30"
                key="ripple-2"
                transition={{
                  duration: modeConfig.phases[currentPhaseIndex]?.duration || 4,
                  delay: 0.6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </>
          )}
        </AnimatePresence>

        {/* 3D Glowing Orb Sphere */}
        <motion.div
          animate={{
            scale: isActive ? orbScale : 1,
            rotate: isActive ? 360 : 0,
          }}
          className="relative flex size-44 items-center justify-center rounded-full shadow-[0_0_50px_rgba(16,185,129,0.35)]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, rgba(52, 211, 153, 0.95), rgba(16, 185, 129, 0.85) 45%, rgba(13, 148, 136, 0.9) 75%, rgba(6, 78, 59, 1) 100%)",
          }}
          transition={{
            scale: {
              duration: modeConfig.phases[currentPhaseIndex]?.duration || 4,
              ease: "easeInOut",
            },
            rotate: {
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            },
          }}
        >
          {/* Internal specular highlight reflection */}
          <div className="absolute top-4 left-6 size-12 rounded-full bg-white/30 blur-sm" />

          {/* Center Text Display */}
          <div className="z-10 flex flex-col items-center justify-center text-center text-white drop-shadow-md">
            <span className="font-bold text-2xl uppercase tracking-wider">
              {isActive ? phase : "Ready"}
            </span>
            {isActive && (
              <motion.span
                className="font-extrabold font-mono text-3xl tabular-nums"
                key={countdown}
              >
                {countdown}s
              </motion.span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Guided Instruction Text */}
      <div className="z-10 flex flex-col items-center gap-1">
        <p className="font-medium text-emerald-600 text-sm dark:text-emerald-400">
          {isActive
            ? getPhaseInstruction()
            : "Press Begin when you are ready to start."}
        </p>
        <span className="text-muted-foreground text-xs">
          Cycles completed: {cyclesCompleted}
        </span>
      </div>

      {/* Bottom Controls */}
      <div className="z-10 mt-6 flex w-full items-center justify-between border-border/40 border-t pt-4">
        <Button
          className="size-8 rounded-full"
          onClick={() => setSoundEnabled((prev) => !prev)}
          size="icon"
          title={soundEnabled ? "Mute audio cues" : "Enable audio cues"}
          variant="ghost"
        >
          {soundEnabled ? (
            <Volume2 className="size-4 text-emerald-500" />
          ) : (
            <VolumeX className="size-4 text-muted-foreground" />
          )}
        </Button>

        <div className="flex items-center gap-2">
          {isActive ? (
            <Button
              className="bg-emerald-600 px-5 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => setIsActive(false)}
            >
              Pause
            </Button>
          ) : (
            <Button
              className="gap-2 bg-emerald-600 px-6 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              onClick={() => setIsActive(true)}
            >
              <Play className="size-4 fill-white" />
              {cyclesCompleted > 0 ? "Resume" : "Begin"}
            </Button>
          )}

          <Button
            className="size-9"
            onClick={handleReset}
            size="icon"
            title="Reset exercise"
            variant="outline"
          >
            <RotateCcw className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
