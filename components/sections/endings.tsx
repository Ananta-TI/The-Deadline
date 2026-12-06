import Image from "next/image";

import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const endings = [
  {
    index: "01",
    title: "Escape",
    status: "Selesai",
    tone: "text-sight border-sight/40 bg-sight/10",
    quote: "“Phew… I thought I was a goner.”",
    copy: "Foundation kembali utuh, monster musnah. Kamu pulang dan berniat melapor ke Headmaster besok.",
  },
  {
    index: "02",
    title: "Tertangkap",
    status: "Gagal",
    tone: "text-due border-due/40 bg-due/10",
    quote: "“S— stay away!!!”",
    copy: "Terlalu sering tertangkap. Monster mendapat makan malam, dan kamu tidak sempat menulis laporan.",
  },
  {
    index: "03",
    title: "Kehabisan waktu",
    status: "Gagal",
    tone: "text-strip border-strip/40 bg-strip/10",
    quote: "“The time… I…”",
    copy: "Jam berdentang lima kali. Tugas belum selesai, dan tidak ada yang bisa memutar waktu kembali.",
  },
];

export function Endings() {
  return (
    <section id="ending" className="relative overflow-hidden border-t border-chalk/10 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[62%] opacity-20 [mask-image:linear-gradient(to_left,black_10%,transparent_92%)] lg:block"
      >
        <Image
          src="/media/art-clocks.png"
          alt=""
          fill
          sizes="60vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,32,0.2),rgba(14,18,32,0.75))]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 border-b border-chalk/10 pb-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-16">
          <div>
            <Overline tone="due">05 — Akhir</Overline>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.03em]">
              Pukul lima.
              <span className="mt-1 block text-due">Waktu habis.</span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14.5px] leading-[1.75] text-chalk/55">
            Tiga cara untuk mengakhiri malam ini. Dua di antaranya tidak
            mengakhiri apa pun.
          </p>
        </Reveal>

        <ol className="mt-2">
          {endings.map((ending) => (
            <li key={ending.index} className="border-b border-chalk/10">
              <Reveal className="grid gap-5 py-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
                <div className="flex items-start gap-5">
                  <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-chalk/25">
                    {ending.index}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-tight tracking-[-0.01em] text-chalk">
                      {ending.title}
                    </h3>
                    <span
                      className={`mt-3 inline-flex items-center border px-2 py-1 font-display text-[8.5px] uppercase tracking-[0.2em] ${ending.tone}`}
                    >
                      {ending.status}
                    </span>
                  </div>
                </div>
                <div>
                  <blockquote className="max-w-[38ch] font-sans text-[17px] italic leading-[1.6] text-chalk/80">
                    {ending.quote}
                  </blockquote>
                  <p className="mt-3 max-w-[52ch] text-[13.5px] leading-[1.75] text-chalk/45">
                    {ending.copy}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={100} className="mt-12">
          <div className="grid gap-5 border border-chalk/12 bg-panel/50 p-6 sm:p-7 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
            <div className="border-chalk/10 lg:border-r lg:pr-10">
              <p className="font-display text-[9px] uppercase tracking-[0.24em] text-sight/70">
                System — escape ending
              </p>
              <p className="mt-2 font-display text-[22px] font-bold tracking-[-0.01em] text-chalk">
                Congratulations!
              </p>
            </div>
            <div>
              <p className="font-sans text-[15px] leading-[1.65] text-chalk/65">
                You have fixed The Foundation and finished all tasks in due time!
              </p>
              <p className="mt-1.5 font-sans text-[13px] text-chalk/35">
                Kamu layak mendapat pujian.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
