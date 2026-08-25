"use client";

import { AlertTriangle, ArrowRight, BrainCircuit, CheckCircle2, HelpCircle, Sparkles } from "lucide-react";
import React from "react";

interface ThoughtRecordViewerProps {
  situation: string;
  automaticThought: string;
  distortion: string;
  distortionExplanation: string;
  reframePrompt: string;
}

export function ThoughtRecordViewer({
  situation,
  automaticThought,
  distortion,
  distortionExplanation,
  reframePrompt,
}: ThoughtRecordViewerProps) {
  return (
    <div className="my-3 w-full max-w-2xl overflow-hidden rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 via-background to-purple-950/20 p-5 shadow-xl backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/40 pb-3">
        <div className="flex items-center gap-2 text-indigo-500">
          <BrainCircuit className="size-5" />
          <span className="font-bold text-sm tracking-wide">
            CBT Thought Reframing & Restructuring
          </span>
        </div>
        <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-semibold text-[11px] text-indigo-500 dark:text-indigo-400">
          Cognitive Restructuring
        </span>
      </div>

      {/* Grid Layout of CBT Process */}
      <div className="mt-4 flex flex-col gap-4">
        {/* Triggering Situation */}
        {situation && (
          <div className="rounded-xl border border-border/50 bg-muted/30 p-3">
            <span className="font-semibold text-muted-foreground text-xs uppercase">
              Triggering Situation / Event:
            </span>
            <p className="mt-0.5 text-foreground text-sm">{situation}</p>
          </div>
        )}

        {/* Automatic Negative Thought */}
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3.5">
          <div className="flex items-center gap-1.5 text-rose-500 font-semibold text-xs uppercase">
            <AlertTriangle className="size-3.5" />
            Automatic Distressing Thought:
          </div>
          <p className="mt-1 font-medium text-foreground text-sm italic">
            "{automaticThought}"
          </p>
        </div>

        {/* Detected Cognitive Distortion */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-600 text-xs uppercase dark:text-amber-400">
              Identified Distortion:
            </span>
            <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-bold text-amber-700 text-xs dark:text-amber-300">
              {distortion}
            </span>
          </div>
          {distortionExplanation && (
            <p className="mt-1.5 text-muted-foreground text-xs leading-relaxed">
              {distortionExplanation}
            </p>
          )}
        </div>

        {/* Cognitive Reframing Prompt & Balanced Alternative */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
          <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-xs uppercase dark:text-emerald-400">
            <Sparkles className="size-3.5" />
            Balanced Reframing Perspective:
          </div>
          <p className="mt-1 text-foreground text-sm leading-relaxed">
            {reframePrompt}
          </p>
        </div>
      </div>
    </div>
  );
}

