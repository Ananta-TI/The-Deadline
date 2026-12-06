"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#cerita", label: "Cerita" },
  { href: "#foundation", label: "Foundation" },
  { href: "#mekanik", label: "HUD" },
  { href: "#monster", label: "Monster" },
  { href: "#ending", label: "Ending" },
  { href: "#tim", label: "Tim" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-chalk/12 bg-night/92 backdrop-blur-md"
          : "border-transparent bg-night/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-6 px-5 lg:px-10">
        <a href="#atas" className="group flex items-center gap-3">
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-[6px] border border-due/50 bg-due/10 font-display text-[11px] font-bold tracking-tight text-due"
          >
            TD
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-semibold tracking-[0.01em] text-chalk">
              The Deadline
            </span>
            <span className="mt-1 font-display text-[9px] uppercase tracking-[0.26em] text-chalk/40">
              Nexus Team
            </span>
          </span>
        </a>

        <nav aria-label="Bagian halaman" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[13.5px] text-chalk/60 transition-colors hover:text-chalk"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-[6px] border border-chalk/15 bg-panel/60 px-2.5 py-1.5 font-display text-[11px] font-medium tabular-nums tracking-[0.18em] text-strip sm:inline-flex">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-due motion-reduce:animate-none" />
            05:00
          </span>
          <a
            href="#cerita"
            className="hidden rounded-[6px] bg-due px-4 py-2 font-display text-[12.5px] font-semibold tracking-[0.02em] text-night transition-colors hover:bg-[#ff6659] sm:inline-flex"
          >
            Mulai baca
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="grid h-9 w-9 place-items-center rounded-[6px] border border-chalk/20 text-chalk/80 lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className="flex flex-col gap-[5px]">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-mobile" className="border-t border-chalk/10 bg-night lg:hidden">
          <nav aria-label="Bagian halaman" className="mx-auto grid max-w-[1240px] gap-1 px-5 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-chalk/8 py-3 font-display text-[13px] uppercase tracking-[0.16em] text-chalk/70"
              >
                {link.label}
                <span aria-hidden className="text-chalk/25">
                  →
                </span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
