"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Keycap } from "@/components/keycap";

const ACTIVE_MS = 10_000;
const COOLDOWN_MS = 30_000;
const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Phase = "idle" | "active" | "cooldown";

const phaseCopy: Record<Phase, { label: string; tone: string; status: string }> = {
  idle: { label: "SIAP", tone: "text-chalk/70", status: "Core Sight siap" },
  active: { label: "AKTIF", tone: "text-sight", status: "Sight aktif" },
  cooldown: { label: "COOLDOWN", tone: "text-strip", status: "Memulihkan" },
};

const tasks = [
  { label: "Perbaiki Foundation sebelum 05:00", state: "aktif" },
  { label: "Temukan buku di perpustakaan", state: "selesai" },
  { label: "Lapor ke Headmaster", state: "terkunci" },
] as const;

function TaskMark({ state }: { state: (typeof tasks)[number]["state"] }) {
  if (state === "selesai") {
    return (
      <span className="grid h-[14px] w-[14px] shrink-0 place-items-center bg-sight">
        <svg viewBox="0 0 12 12" aria-hidden className="h-2.5 w-2.5">
          <path
            d="M2 6.4 4.6 9 10 3.4"
            fill="none"
            stroke="#0E1220"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      </span>
    );
  }
  if (state === "aktif") {
    return (
      <span className="grid h-[14px] w-[14px] shrink-0 place-items-center border border-sight/80">
        <span aria-hidden className="h-1.5 w-1.5 bg-sight/70" />
      </span>
    );
  }
  return <span className="h-[14px] w-[14px] shrink-0 border border-chalk/20" />;
}

export function SkillPanel() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [remaining, setRemaining] = useState(0);
  const [endsAt, setEndsAt] = useState(0);
  const [announce, setAnnounce] = useState("Core Sight siap digunakan.");
  const panelRef = useRef<HTMLDivElement | null>(null);

  const total = phase === "active" ? ACTIVE_MS : COOLDOWN_MS;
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
      if (event.key.toLowerCase() !== "q") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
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

  return (
    <div
      ref={panelRef}
      className={`relative overflow-hidden rounded-[6px] border bg-[linear-gradient(180deg,#171D31_0%,#101625_100%)] transition-shadow duration-500 ${
        phase === "active"
          ? "border-sight/45 shadow-[0_0_60px_-18px_rgba(48,224,208,0.55)]"
          : "border-chalk/15"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(0deg,#E8ECF4_0_1px,transparent_1px_4px)]"
      />

      <div className="relative flex items-center justify-between border-b border-chalk/10 px-4 py-3 sm:px-5">
        <span className="font-display text-[10px] uppercase tracking-[0.26em] text-chalk/45">
          HUD / Skill strip
        </span>
        <span className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.18em] text-chalk/60">
          <span
            aria-hidden
            className={`h-1.5 w-1.5 ${
              phase === "active" ? "bg-sight" : phase === "cooldown" ? "bg-strip" : "bg-chalk/35"
            }`}
          />
          {phaseCopy[phase].status}
        </span>
      </div>

      <div className="relative grid grid-cols-3 gap-2 p-4 sm:gap-3 sm:p-5">
        <div className="flex flex-col justify-between gap-2 border border-chalk/12 bg-night/50 p-2 sm:gap-3 sm:p-3">
          <Keycap className="self-start">E</Keycap>
          <div>
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.1em] text-chalk/85 sm:text-[11px] sm:tracking-[0.14em]">
              Periksa
            </p>
            <p className="mt-1 hidden font-sans text-[11px] leading-snug text-chalk/40 sm:block">
              Objek, buku, pintu
            </p>
          </div>
        </div>

        <div
          className={`flex flex-col items-center justify-between gap-2 border p-2.5 transition-colors duration-300 sm:p-3 ${
            phase === "active"
              ? "border-sight/60 bg-sight/[0.06]"
              : phase === "cooldown"
                ? "border-strip/35 bg-night/50"
                : "border-chalk/20 bg-night/50"
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <Keycap active={phase !== "idle"}>Q</Keycap>
            <span className="hidden font-display text-[9px] uppercase tracking-[0.16em] text-chalk/35 sm:inline">
              10s / 30s
            </span>
          </div>
          <div className="relative grid h-[72px] w-[72px] place-items-center sm:h-[94px] sm:w-[94px]">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r={RADIUS}
                fill="none"
                stroke="#E8ECF4"
                strokeOpacity={0.12}
                strokeWidth="3"
              />
              <circle
                cx="60"
                cy="60"
                r={RADIUS}
                fill="none"
                stroke={ringColor}
                strokeOpacity={phase === "idle" ? 0.25 : 1}
                strokeWidth="3"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, pct)))}
                strokeLinecap="butt"
                className="transition-[stroke-dashoffset] duration-100 ease-linear"
              />
            </svg>
            <div className="relative text-center leading-none">
              <p
                className={`font-display text-[18px] font-bold tabular-nums sm:text-[22px] ${phaseCopy[phase].tone}`}
              >
                {phase === "idle" ? "10" : seconds}
                <span className="ml-0.5 text-[10px] font-medium text-chalk/40">s</span>
              </p>
              <p className="mt-1 font-display text-[8px] uppercase tracking-[0.16em] text-chalk/40 sm:text-[8.5px] sm:tracking-[0.2em]">
                {phaseCopy[phase].label}
              </p>
            </div>
          </div>
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-chalk/85">
            Core Sight
          </p>
        </div>

        <div className="flex flex-col justify-between gap-3 border border-dashed border-chalk/12 bg-night/30 p-2.5 sm:p-3">
          <Keycap className="self-start opacity-50">F</Keycap>
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-chalk/35">
              Strip
            </p>
            <p className="mt-1 font-sans text-[11px] leading-snug text-chalk/25">
              Terkunci
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-chalk/10 px-4 py-4 sm:px-5">
        <p className="font-display text-[9.5px] uppercase tracking-[0.24em] text-chalk/35">
          Daftar tugas
        </p>
        <ul className="mt-3 space-y-2.5">
          {tasks.map((task) => (
            <li key={task.label} className="flex items-center gap-3">
              <TaskMark state={task.state} />
              <span
                className={`font-sans text-[12.5px] leading-tight ${
                  task.state === "terkunci" ? "text-chalk/30" : "text-chalk/75"
                }`}
              >
                {task.label}
              </span>
              <span className="ml-auto font-display text-[8.5px] uppercase tracking-[0.18em] text-chalk/30">
                {task.state}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex justify-end border-t border-chalk/10 px-4 py-4 sm:px-5">
        <button
          type="button"
          onClick={activate}
          disabled={phase !== "idle"}
          aria-keyshortcuts="q"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-3.5 py-2.5 font-display text-[12px] font-semibold transition-colors duration-200 sm:w-auto ${
            phase === "idle"
              ? "bg-sight text-night hover:bg-[#5ee9dd]"
              : "cursor-not-allowed border border-chalk/15 bg-night/40 text-chalk/40"
          }`}
        >
          <span
            aria-hidden
            className={`grid h-5 w-5 place-items-center rounded-[3px] border text-[10px] font-semibold leading-none ${
              phase === "idle"
                ? "border-night/30 text-night/70"
                : "border-chalk/20 text-chalk/40"
            }`}
          >
            Q
          </span>
          {phase === "idle"
            ? "Aktifkan Core Sight"
            : phase === "active"
              ? `Aktif · ${seconds}s`
              : `Cooldown · ${seconds}s`}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
