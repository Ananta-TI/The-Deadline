import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

export function Closing() {
  return (
    <section className="relative overflow-hidden border-t border-chalk/10">
      <div
        aria-hidden
        className="hatch-band absolute inset-0 [mask-image:linear-gradient(to_top,black_10%,transparent_92%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_120%_at_20%_100%,rgba(14,18,32,0.35),rgba(14,18,32,0.9))]"
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-20 lg:px-10 lg:py-24">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Overline>Sebelum pukul 05:00</Overline>
            <h2 className="mt-5 max-w-[18ch] text-balance font-display text-[clamp(2.2rem,5.2vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em]">
              Kerjakan tugasmu.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.75] text-chalk/55">
              Baca dulu bagaimana malam ini dimulai, atau langsung coba HUD-nya.
              Foundation tidak akan memperbaiki dirinya sendiri.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <a
              href="#cerita"
              className="inline-flex items-center justify-center gap-2.5 rounded-[6px] bg-due px-5 py-3 font-display text-[13px] font-semibold text-night transition-colors duration-200 hover:bg-[#ff6659]"
            >
              Baca alur cerita
              <span aria-hidden>↓</span>
            </a>
            <a
              href="#mekanik"
              className="inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-chalk/25 px-5 py-3 font-display text-[13px] font-semibold text-chalk/85 transition-colors duration-200 hover:border-chalk/50 hover:text-chalk"
            >
              Coba Core Sight
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-chalk/15 pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35">
                Durasi
              </dt>
              <dd className="mt-1.5 font-display text-[13px] text-chalk/80">Satu malam</dd>
            </div>
            <div>
              <dt className="font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35">
                Batas waktu
              </dt>
              <dd className="mt-1.5 font-display text-[13px] text-chalk/80">05:00</dd>
            </div>
            <div>
              <dt className="font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35">
                Ending
              </dt>
              <dd className="mt-1.5 font-display text-[13px] text-chalk/80">Tiga</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
