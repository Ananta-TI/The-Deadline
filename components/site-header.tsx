"use client";

import { useEffect, useState } from "react";

type IconProps = { className?: string };

function BookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 6.4C10.2 5.2 8 4.7 5 4.7v12.6c3 0 5.2.5 7 1.7 1.8-1.2 4-1.7 7-1.7V4.7c-3 0-5.2.5-7 1.7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M12 6.4V19" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function GemIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 3 21 9 12 21 3 9l9-6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M3 9h18" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function EyeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M2.5 12Q12 3.8 21.5 12Q12 20.2 2.5 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 7.2V12l3 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M6 21V4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M6 4h11l-2.2 3.5L17 11H6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UsersIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <circle
        cx="9"
        cy="8"
        r="3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle
        cx="17"
        cy="9"
        r="2.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M15.6 15.2c2.7.3 4.9 2.3 4.9 4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowUpRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M7 17 17 7M7 7h10v10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const links = [
  { href: "#cerita", label: "Cerita", Icon: BookIcon },
  { href: "#foundation", label: "Foundation", Icon: GemIcon },
  { href: "#mekanik", label: "HUD", Icon: EyeIcon },
  { href: "#monster", label: "Monster", Icon: ClockIcon },
  { href: "#ending", label: "Ending", Icon: FlagIcon },
  { href: "#tim", label: "Tim", Icon: UsersIcon },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 180) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((target): target is HTMLElement => Boolean(target));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex w-full justify-center">
      <div
        className={`pointer-events-auto relative flex flex-col transition-all duration-500 ease-in-out ${
          scrolled
            ? "mt-4 w-[calc(100%-1.5rem)] max-w-[1120px] rounded-3xl bg-[#F3F1EA]/92 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.75)] backdrop-blur-2xl backdrop-saturate-150 xl:rounded-full"
            : open
              ? "mt-0 w-full max-w-full bg-night/90 backdrop-blur-xl"
              : "mt-0 w-full max-w-full bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex w-full items-center justify-between gap-4 transition-all duration-500 ease-in-out ${
            scrolled
              ? "px-5 py-2.5 lg:px-7"
              : "max-w-[1240px] px-4 py-4 sm:px-6 lg:px-10"
          }`}
        >
          <a
            href="#atas"
            onClick={() => setOpen(false)}
            aria-label="The Deadline — kembali ke atas"
            className="group flex shrink-0 items-center gap-3 py-1"
          >
            <span
              aria-hidden
              className="grid h-8 w-8 place-items-center rounded-[6px] border border-due/50 bg-due/10 font-display text-[11px] font-bold tracking-tight text-due transition-colors duration-300 group-hover:bg-due/20"
            >
              TD
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-[15px] font-semibold tracking-[0.01em] transition-colors duration-300 ${
                  scrolled ? "text-night" : "text-chalk"
                }`}
              >
                The Deadline
              </span>
              <span
                className={`mt-1 font-display text-[8.5px] uppercase tracking-[0.26em] transition-colors duration-300 ${
                  scrolled ? "text-night/45" : "text-chalk/40"
                }`}
              >
                Nexus Team
              </span>
            </span>
          </a>

          <nav
            aria-label="Bagian halaman"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map(({ href, label, Icon }) => {
              const isActive = active === href;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative flex items-center gap-1.5 rounded-full px-2.5 py-2 font-sans text-[13px] font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sight ${
                    isActive
                      ? scrolled
                        ? "text-night"
                        : "text-chalk"
                      : scrolled
                        ? "text-night/55 hover:text-night"
                        : "text-chalk/55 hover:text-chalk"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 transition-opacity duration-300 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-60 group-hover:opacity-100"
                    }`}
                  />
                  <span>{label}</span>
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-due transition-all duration-300 ${
                      isActive ? "w-6" : "w-0 group-hover:w-6"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#cerita"
              className={`group hidden items-center gap-2 rounded-full px-5 py-2.5 font-sans text-[13px] font-bold transition-all duration-300 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sight lg:inline-flex ${
                scrolled
                  ? "bg-night text-chalk shadow-[0_8px_22px_-12px_rgba(14,18,32,0.85)] hover:bg-[#1c243b] hover:shadow-[0_12px_28px_-12px_rgba(14,18,32,0.9)]"
                  : "bg-due text-night shadow-[0_8px_22px_-12px_rgba(255,75,62,0.9)] hover:bg-[#ff6659] hover:shadow-[0_12px_28px_-12px_rgba(255,75,62,0.9)]"
              }`}
            >
              <span>Mulai baca</span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                  scrolled ? "text-sight" : "text-night"
                }`}
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border shadow-sm backdrop-blur-md transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sight lg:hidden ${
                scrolled
                  ? "border-night/15 bg-night/5 text-night hover:bg-night/10"
                  : "border-chalk/20 bg-chalk/5 text-chalk hover:bg-chalk/10"
              }`}
            >
              <span aria-hidden className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id="menu-mobile"
          className={`grid overflow-hidden transition-all duration-500 ease-in-out lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
          inert={!open}
        >
          <div className="min-h-0">
            <div className="flex flex-col px-5 pb-6 sm:px-6">
              <div
                aria-hidden
                className={`mb-1 h-px w-full ${
                  scrolled ? "bg-night/10" : "bg-chalk/10"
                }`}
              />
              {links.map(({ href, label, Icon }) => {
                const isActive = active === href;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 border-b py-3.5 text-[14px] transition-colors duration-300 ${
                      scrolled ? "border-night/10" : "border-chalk/10"
                    } ${
                      isActive
                        ? scrolled
                          ? "font-semibold text-night"
                          : "font-semibold text-chalk"
                        : scrolled
                          ? "font-medium text-night/60 hover:text-night"
                          : "font-medium text-chalk/65 hover:text-chalk"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isActive
                          ? "text-due"
                          : scrolled
                            ? "text-night/40"
                            : "text-chalk/40"
                      }`}
                    />
                    <span>{label}</span>
                    {isActive ? (
                      <span
                        aria-hidden
                        className="ml-auto h-1.5 w-1.5 bg-due"
                      />
                    ) : null}
                  </a>
                );
              })}
              <a
                href="#cerita"
                onClick={() => setOpen(false)}
                className={`mt-5 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors duration-300 ${
                  scrolled
                    ? "bg-night text-chalk hover:bg-[#1c243b]"
                    : "bg-due text-night hover:bg-[#ff6659]"
                }`}
              >
                <span>Mulai baca</span>
                <ArrowUpRight
                  className={`h-4 w-4 ${
                    scrolled ? "text-sight" : "text-night"
                  }`}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
