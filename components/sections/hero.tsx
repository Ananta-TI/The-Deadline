import { Frame } from "@/components/frame";
import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const facts = [
  { label: "Genre", value: "Horor psikologis" },
  { label: "Waktu", value: "00:00 — 05:00" },
  { label: "Kunci", value: "E · Q · F" },
];

export function Hero() {
  return (
    <section id="atas" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blueprint absolute inset-0 opacity-50 [mask-image:radial-gradient(120%_90%_at_60%_10%,black,transparent_72%)]" />
        <div className="absolute -right-24 top-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(177,76,255,0.18),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-20%] left-[10%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,75,62,0.12),transparent_70%)] blur-2xl" />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-5 pt-28 lg:px-10 lg:pt-36">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <Overline>A game by Nexus Team</Overline>

            <h1 className="mt-6 font-display text-[clamp(3.9rem,11vw,7.4rem)] font-bold leading-[0.84] tracking-[-0.03em]">
              <span className="block text-chalk">The</span>
              <span className="block text-due">Deadline</span>
            </h1>

            <p className="mt-5 font-display text-[12px] uppercase tracking-[0.3em] text-chalk/45">
              Minggu terakhir semester
            </p>

            <p className="mt-7 max-w-[47ch] text-[16px] leading-[1.72] text-chalk/65 sm:text-[16.5px]">
              Kamu tertidur di perpustakaan dengan tumpukan tugas. Kamu bangun di
              akademi sihir, lima jam sebelum pagi — dan satu-satunya yang
              menahan monster di luar sudah retak di depan matamu.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#cerita"
                className="inline-flex items-center justify-center gap-2.5 rounded-[6px] bg-due px-5 py-3 font-display text-[13px] font-semibold text-night transition-colors duration-200 hover:bg-[#ff6659]"
              >
                Baca alur cerita
                <span aria-hidden className="text-[15px] leading-none">
                  ↓
                </span>
              </a>
              <a
                href="#mekanik"
                className="inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-chalk/20 px-5 py-3 font-display text-[13px] font-semibold text-chalk/85 transition-colors duration-200 hover:border-chalk/45 hover:text-chalk"
              >
                Coba Core Sight
              </a>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:pl-2">
            <Frame
              src="/media/art-foundation-dark.png"
              alt="Ilustrasi Foundation yang dikelilingi siluet monster bermata putih"
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              caption="Malam pertama — Foundation retak"
              captionRight="Key art"
              className="group"
              imageClassName="group-hover:scale-[1.02]"
            >
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_40%,transparent_35%,rgba(14,18,32,0.55)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-chalk/15 bg-night/80 px-3 py-2 font-display text-[9.5px] uppercase tracking-[0.18em] backdrop-blur-sm">
                <span className="flex items-center gap-2 text-chalk/70">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 animate-pulse bg-due motion-reduce:animate-none"
                  />
                  Foundation: retak
                </span>
                <span className="tabular-nums text-strip">T–05:00:00</span>
              </div>
            </Frame>

            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-chalk/10 pt-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-display text-[9px] uppercase tracking-[0.24em] text-chalk/35">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 font-display text-[12.5px] tracking-[0.02em] text-chalk/80">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div aria-hidden className="hatch-band mt-16 h-9 w-full border-y border-chalk/10" />
    </section>
  );
}
