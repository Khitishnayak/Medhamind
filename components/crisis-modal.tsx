"use client";

import { AlertTriangle, Globe, HeartHandshake, PhoneCall, ShieldAlert, X } from "lucide-react";
import React, { useState } from "react";
import { GLOBAL_CRISIS_HOTLINES, type EmergencyHotline } from "@/lib/ai/knowledge-base";
import { EmergencyHotlineCard } from "./emergency-hotline-card";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface CrisisModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CrisisModal({ isOpen, onOpenChange }: CrisisModalProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>("All");

  const countries = ["All", "United States", "India", "United Kingdom", "Canada", "Australia"];

  const filteredHotlines =
    selectedCountry === "All"
      ? GLOBAL_CRISIS_HOTLINES
      : GLOBAL_CRISIS_HOTLINES.filter((h) => h.country === selectedCountry);

  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto rounded-2xl border-rose-500/30 p-0 sm:max-w-2xl">
        <DialogHeader className="border-b bg-gradient-to-r from-rose-900/30 via-rose-950/20 to-orange-950/20 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-rose-600 text-white shadow-lg">
              <ShieldAlert className="size-6 animate-pulse" />
            </div>
            <div>
              <DialogTitle className="font-bold text-xl text-rose-500">
                Immediate Crisis & Emergency Support
              </DialogTitle>
              <DialogDescription className="mt-1 text-muted-foreground text-xs sm:text-sm">
                If you are feeling overwhelmed, hopeless, or having thoughts of self-harm, please connect with a compassionate counselor right now.
              </DialogDescription>
            </div>
          </div>

          {/* Quick Country Selector */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2">
            <span className="mr-1 font-medium text-muted-foreground text-xs">Filter country:</span>
            {countries.map((country) => (
              <button
                className={`rounded-lg px-2.5 py-1 font-medium text-xs transition-all ${
                  selectedCountry === country
                    ? "bg-rose-600 text-white shadow-sm dark:bg-rose-500"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
                key={country}
                onClick={() => setSelectedCountry(country)}
                type="button"
              >
                {country}
              </button>
            ))}
          </div>
        </DialogHeader>

        {/* Hotlines Directory */}
        <div className="p-6">
          <EmergencyHotlineCard
            country={selectedCountry === "All" ? "Global" : selectedCountry}
            hotlines={filteredHotlines}
            isEmergency={true}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

