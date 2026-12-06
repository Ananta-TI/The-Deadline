"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const ACTIVE_MS = 10_000;
const COOLDOWN_MS = 30_000;
const RADIUS = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Phase = "idle" | "active" | "cooldown";

const phaseCopy: Record<
  Phase,
  { label: string; status: string; tone: string; dot: string }
> = {
  idle: {
    label: "Siap",
    status: "Siap",
    tone: "text-chalk/60",
    dot: "bg-chalk/35",
  },
  active: {
    label: "Aktif",
    status: "Sight aktif",
    tone: "text-sight",
    dot: "bg-sight",
  },
  cooldown: {
    label: "Pulih",
    status: "Memulihkan",
    tone: "text-strip",
    dot: "bg-strip",
  },
};

function EyeGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M2.5 12Q12 3.5 21.5 12Q12 20.5 2.5 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="2.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function SkillPanel() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [remaining, setRemaining] = useState(0);
  const [endsAt, setEndsAt] = useState(0);
  const [announce, setAnnounce] = useState("Core Sight siap digunakan.");

  const seconds = Math.ceil(remaining / 1000);

  useEffect(() => {
    if (phase === "idle") return;
    const id = window.setInterval(() => {
      const left = Math.max(0, endsAt - Date.now());
      setRemaining(left);
      if (left > 0) return;
      if (phase === "active") {
        setPhase("cooldown");
        setEndsAt(Date.now() + COOLDOWN_MS);
        setRemaining(COOLDOWN_MS);
        setAnnounce("Core Sight habis. Cooldown tiga puluh detik.");
      } else {
        setPhase("idle");
        setEndsAt(0);
        setRemaining(0);
        setAnnounce("Core Sight siap digunakan lagi.");
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, endsAt]);

  const activate = useCallback(() => {
    if (phase !== "idle") return;
    setPhase("active");
    setEndsAt(Date.now() + ACTIVE_MS);
    setRemaining(ACTIVE_MS);
    setAnnounce("Core Sight aktif selama sepuluh detik.");
  }, [phase]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key.toLowerCase() !== "g") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      activate();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activate]);

  const pct =
    phase === "active"
      ? remaining / ACTIVE_MS
      : phase === "cooldown"
        ? 1 - remaining / COOLDOWN_MS
        : 1;

  const ringColor =
    phase === "active" ? "#30E0D0" : phase === "cooldown" ? "#FFB347" : "#E8ECF4";

  const buttonLabel =
    phase === "idle"
      ? "Aktifkan Core Sight (G)"
      : phase === "active"
        ? `Core Sight aktif, ${seconds} detik tersisa`
        : `Core Sight memulihkan, ${seconds} detik tersisa`;

  return (
    <div
      data-skill-panel
      className={`relative overflow-hidden rounded-[6px] border bg-night transition-[border-color,box-shadow] duration-500 ${
        phase === "active"
          ? "border-sight/50 shadow-[0_0_70px_-24px_rgba(48,224,208,0.65)]"
          : "border-chalk/15"
      }`}
    >
      <div className="relative aspect-[4/3] sm:aspect-[16/10]">
        <div
          className={`absolute inset-0 transition-transform duration-[1200ms] ease-out motion-reduce:transition-none ${
            phase === "active" ? "scale-[1.035]" : "scale-100"
          }`}
        >
          <Image
            src="/media/still-corridor.jpg"
            alt="Koridor barat dengan deretan loker, lampu langit-langit, dan pintu kelas di ujung lorong"
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover saturate-[0.8] contrast-[1.06] brightness-[0.8]"
          />
        </div>

        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,32,0.62)_0%,rgba(14,18,32,0.16)_38%,rgba(14,18,32,0.78)_100%)]"
        />
        <div
          aria-hidden
          className={`absolute inset-0 bg-[radial-gradient(72%_64%_at_55%_46%,rgba(48,224,208,0.18),transparent_68%)] transition-opacity duration-700 ${
            phase === "active" ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(0deg,#E8ECF4_0_1px,transparent_1px_3px)]"
        />

        {phase === "active" ? (
          <div aria-hidden className="sight-scan pointer-events-none absolute inset-0" />
        ) : null}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3.5 sm:p-5">
          <div className="max-w-[64%] border-l border-sight/60 pl-2.5 sm:pl-3">
            <p className="font-display text-[7.5px] uppercase tracking-[0.26em] text-sight/85 sm:text-[8.5px]">
              Objektif
            </p>
            <p className="mt-1.5 font-display text-[10.5px] font-semibold uppercase leading-[1.35] tracking-[0.08em] text-chalk/90 sm:text-[12.5px]">
              Perbaiki Foundation
              <br />
              sebelum 05:00
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-display text-[14px] font-semibold leading-none tabular-nums tracking-[0.06em] text-chalk/90 sm:text-[17px]">
              04:47
            </p>
            <div className="ml-auto mt-1.5 h-[3px] w-14 bg-chalk/15 sm:w-20">
              <div className="h-full w-[62%] bg-strip/85" />
            </div>
            <p className="mt-1 font-display text-[7px] uppercase tracking-[0.16em] text-chalk/40 sm:text-[8px]">
              Foundation · 62%
            </p>
          </div>
        </div>

        <div
          aria-hidden
          className={`absolute left-[52%] top-[35%] transition-all duration-700 motion-reduce:transition-none ${
            phase === "active"
              ? "translate-y-0 opacity-100"
              : "translate-y-1 opacity-0"
          }`}
        >
          <div className="relative h-12 w-16 sm:h-16 sm:w-24">
            <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-sight/80" />
            <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-sight/80" />
            <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-sight/80" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-sight/80" />
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sight shadow-[0_0_10px_2px_rgba(48,224,208,0.55)]" />
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap font-display text-[7.5px] uppercase tracking-[0.22em] text-sight sm:mt-2 sm:text-[8.5px]">
            <span className="h-1 w-1 bg-sight" />
            Jejak · 12 m
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-5">
          <button
            type="button"
            onClick={activate}
            disabled={phase !== "idle"}
            aria-keyshortcuts="g"
            aria-label={buttonLabel}
            className={`group/skill flex flex-col items-start text-left ${
              phase === "idle" ? "cursor-pointer" : "cursor-default"
            }`}
          >
            <span className="relative grid h-14 w-14 place-items-center sm:h-[68px] sm:w-[68px]">
              <svg
                viewBox="0 0 64 64"
                aria-hidden
                className="absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="32"
                  cy="32"
                  r={RADIUS}
                  fill="none"
                  stroke="#E8ECF4"
                  strokeOpacity={0.18}
                  strokeWidth="2.5"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={RADIUS}
                  fill="none"
                  stroke={ringColor}
                  strokeOpacity={phase === "idle" ? 0.3 : 1}
                  strokeWidth="2.5"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={
                    CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, pct)))
                  }
                  strokeLinecap="butt"
                  className="transition-[stroke-dashoffset] duration-100 ease-linear"
                />
              </svg>

              <span
                className={`absolute inset-[7px] grid place-items-center rounded-full border bg-night/70 backdrop-blur-[2px] transition-colors duration-300 ${
                  phase === "active"
                    ? "border-sight/60 text-sight"
                    : phase === "cooldown"
                      ? "border-strip/45 text-strip/80"
                      : "border-chalk/20 text-chalk/75 group-hover/skill:border-sight/50 group-hover/skill:text-sight/90"
                }`}
              >
                <EyeGlyph className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>

              <span
                className={`absolute -right-1 -top-1 grid h-[19px] w-[19px] place-items-center rounded-[3px] border font-display text-[9px] font-semibold leading-none ${
                  phase === "active"
                    ? "border-sight/60 bg-sight text-night"
                    : "border-chalk/25 bg-panel text-chalk/80"
                }`}
              >
                G
              </span>
            </span>

            <span className="mt-1.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-chalk/85 sm:text-[10.5px]">
              Core Sight
            </span>
            <span
              className={`mt-0.5 font-display text-[8px] uppercase tracking-[0.16em] sm:text-[8.5px] ${phaseCopy[phase].tone}`}
            >
              {phase === "idle"
                ? "Siap — tekan G"
                : `${phaseCopy[phase].label} · ${seconds} dtk`}
            </span>
          </button>

          <div className="hidden min-w-0 flex-col items-end gap-1.5 pb-1 text-right sm:flex">
            <span className="flex items-center gap-2 font-display text-[8.5px] uppercase tracking-[0.2em] text-chalk/50">
              <span className={`h-1.5 w-1.5 ${phaseCopy[phase].dot}`} />
              {phaseCopy[phase].status}
            </span>
            <span className="font-display text-[7.5px] uppercase tracking-[0.18em] text-chalk/30">
              Koridor barat · lantai 2
            </span>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
