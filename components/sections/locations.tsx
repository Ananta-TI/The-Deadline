import Image from "next/image";

import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const locations = [
  { name: "Koridor", note: "Lorong utama — lampu darurat", src: "/media/still-corridor.jpg", index: "01" },
  { name: "Perpustakaan", note: "Meja tempat kamu tertidur", src: "/media/still-library.jpg", index: "02" },
  { name: "Lab komputer", note: "Ruang praktikum lantai dua", src: "/media/still-lab.jpg", index: "03" },
  { name: "Ruang kelas", note: "Papan tulis, jendela gelap", src: "/media/still-classroom.jpg", index: "04" },
  { name: "Tangga & jendela", note: "Pintu darurat yang tidak terbuka", src: "/media/still-window.jpg", index: "05" },
  { name: "Aula olahraga", note: "Tempat terakhir untuk bersembunyi", src: "/media/still-gym.jpg", index: "06" },
];

export function Locations() {
  return (
    <section aria-labelledby="lokasi-title" className="relative border-y border-chalk/10 bg-panel/25">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-16 lg:px-10 lg:py-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Overline>Lokasi</Overline>
            <h2
              id="lokasi-title"
              className="mt-4 max-w-[26ch] font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.01em]"
            >
              Enam tempat yang bisa kamu jelajahi sebelum pukul lima.
            </h2>
          </div>
          <div className="flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.2em] text-chalk/35">
            <span aria-hidden>←</span>
            Geser
            <span aria-hidden>→</span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul
            aria-label="Render lingkungan dari Blender"
            className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-color:#2b3452_transparent] [scrollbar-width:thin]"
          >
            {locations.map((location) => (
              <li
                key={location.name}
                className="group w-[264px] shrink-0 snap-start sm:w-[340px] lg:w-[384px]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border border-chalk/15 bg-night">
                  <Image
                    src={location.src}
                    alt={`Render lingkungan: ${location.name}`}
                    fill
                    sizes="(max-width: 640px) 264px, 384px"
                    className="stills object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[#2c1d52]/45 mix-blend-color"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,18,32,0.65)_100%)]"
                  />
                  <span className="absolute left-2.5 top-2.5 font-display text-[9px] uppercase tracking-[0.22em] text-chalk/60">
                    {location.index}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-chalk/10 pt-3">
                  <h3 className="font-display text-[13.5px] font-semibold tracking-[0.02em] text-chalk/90">
                    {location.name}
                  </h3>
                  <p className="text-right font-sans text-[11px] leading-tight text-chalk/40">
                    {location.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-3 font-sans text-[11.5px] text-chalk/30">
            Render environment langsung dari Blender — masih dalam pengembangan.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
