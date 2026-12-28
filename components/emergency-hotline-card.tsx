"use client";

import {
  AlertCircle,
  Globe,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
} from "lucide-react";
import type { EmergencyHotline } from "@/lib/ai/knowledge-base";
import { Button } from "./ui/button";

type EmergencyHotlineCardProps = {
  hotlines: EmergencyHotline[];
  country?: string;
  isEmergency?: boolean;
};

export function EmergencyHotlineCard({
  hotlines,
  country = "Your Area",
  isEmergency = true,
}: EmergencyHotlineCardProps) {
  return (
    <div
      className={`my-3 w-full max-w-2xl overflow-hidden rounded-2xl border shadow-xl backdrop-blur-md transition-all ${
        isEmergency
          ? "border-rose-500/40 bg-gradient-to-br from-rose-950/20 via-background to-orange-950/20"
          : "border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-background to-teal-950/20"
      }`}
    >
      {/* Header Badge */}
      <div
        className={`flex items-center gap-3 px-5 py-3.5 text-white ${
          isEmergency
            ? "bg-rose-600 dark:bg-rose-700"
            : "bg-emerald-600 dark:bg-emerald-700"
        }`}
      >
        <ShieldAlert className="size-5 shrink-0 animate-pulse" />
        <div>
          <h4 className="font-bold text-sm uppercase tracking-wide">
            24/7 Emergency & Crisis Support Directory ({country})
          </h4>
          <p className="text-white/90 text-xs">
            Free, confidential, and available right now. You are not alone.
          </p>
        </div>
      </div>

      {/* Hotlines List */}
      <div className="flex flex-col divide-y divide-border/40 p-4">
        {hotlines.map((hotline, idx) => (
          <div
            className={`flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
              idx === 0 ? "pt-1" : ""
            }`}
            key={`${hotline.name}-${idx}`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground text-sm">
                  {hotline.name}
                </span>
                <span className="rounded-full bg-muted px-2 py-0.5 font-medium text-[10px] text-muted-foreground">
                  {hotline.hours}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground text-xs leading-relaxed">
                {hotline.description}
              </p>
              {hotline.languages && hotline.languages.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {hotline.languages.slice(0, 3).map((lang) => (
                    <span
                      className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-secondary-foreground"
                      key={lang}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              {hotline.phoneNumber && (
                <Button
                  asChild
                  className="h-8 gap-1.5 bg-rose-600 font-semibold text-white text-xs hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
                  size="sm"
                >
                  <a
                    href={`tel:${hotline.phoneNumber.replace(/[^0-9+]/g, "")}`}
                  >
                    <PhoneCall className="size-3.5" />
                    Call {hotline.phoneNumber}
                  </a>
                </Button>
              )}

              {hotline.smsNumber && (
                <Button
                  asChild
                  className="h-8 gap-1.5 text-xs"
                  size="sm"
                  variant="outline"
                >
                  <a
                    href={`sms:${hotline.smsNumber}${
                      hotline.smsKeyword ? `?body=${hotline.smsKeyword}` : ""
                    }`}
                  >
                    <MessageSquare className="size-3.5 text-orange-500" />
                    Text {hotline.smsKeyword ? `"${hotline.smsKeyword}"` : ""}{" "}
                    to {hotline.smsNumber}
                  </a>
                </Button>
              )}

              {hotline.website && (
                <Button
                  asChild
                  className="size-8"
                  size="icon"
                  title="Visit Website"
                  variant="ghost"
                >
                  <a
                    href={hotline.website}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Globe className="size-3.5 text-muted-foreground" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Safety Notice Footer */}
      <div className="flex items-center gap-2 border-border/40 border-t bg-muted/40 px-5 py-2.5 text-muted-foreground text-xs">
        <AlertCircle className="size-3.5 shrink-0 text-amber-500" />
        <span>
          If you or someone you know is in immediate life-threatening danger,
          please dial your local emergency services (e.g. 911, 999, 112) or go
          to the nearest emergency room.
        </span>
      </div>
    </div>
  );
}
