import { Keycap } from "@/components/keycap";
import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";
import { SkillPanel } from "@/components/skill-panel";

const controls = [
  {
    key: "E",
    name: "Periksa",
    copy: "Periksa objek, buku, dan pintu di sekitarmu.",
    locked: false,
  },
  {
    key: "G",
    name: "Core Sight",
    copy: "Jejak monster terlihat selama skill menyala. Aktif 10 detik, cooldown 30 detik.",
    locked: false,
  },
  {
    key: "F",
    name: "Strip",
    copy: "Slot-nya ada di HUD. Belum terbuka di build ini.",
    locked: true,
  },
];

export function Mechanics() {
  return (
    <section id="mekanik" className="relative border-t border-chalk/10 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_30%,rgba(48,224,208,0.06),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 border-b border-chalk/10 pb-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-16">
          <div>
            <Overline tone="sight">03 — Mekanik</Overline>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Core Sight
              <span className="mt-1 block text-[0.55em] font-semibold leading-[1.15] text-chalk/45">
                Sepuluh detik untuk melihat yang tak terlihat.
              </span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14.5px] leading-[1.75] text-chalk/55">
            Kamu menemukannya di halaman buku yang seharusnya tidak bisa dibaca:
            gambar mata dengan coretan tangan di sekelilingnya.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <ul className="border-t border-chalk/10">
              {controls.map((control) => (
                <li
                  key={control.key}
                  className="grid grid-cols-[auto_1fr] gap-4 border-b border-chalk/10 py-5"
                >
                  <Keycap active={control.key === "G"}>{control.key}</Keycap>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.1em] text-chalk/90">
                        {control.name}
                      </h3>
                      {control.locked ? (
                        <span className="border border-chalk/15 px-1.5 py-0.5 font-display text-[8.5px] uppercase tracking-[0.16em] text-chalk/35">
                          Terkunci
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 max-w-[44ch] text-[14px] leading-[1.7] text-chalk/55">
                      {control.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <figure className="mt-8 border-l-2 border-sight/60 pl-5">
              <figcaption className="font-display text-[9.5px] uppercase tracking-[0.22em] text-sight/80">
                Catatan halaman 3
              </figcaption>
              <blockquote className="mt-2.5 max-w-[42ch] font-sans text-[14.5px] italic leading-[1.75] text-chalk/55">
                “Gambar mata dengan judul Heightened Sight, dikelilingi coretan
                seakan-akan ada tulisan banyak.”
              </blockquote>
            </figure>

            <p className="mt-8 max-w-[42ch] text-[13px] leading-relaxed text-chalk/40">
              Jangan habiskan cahayanya di koridor kosong. Monster tidak
              menunggu kamu selesai melihat.
            </p>

            <dl className="mt-6 grid max-w-[360px] grid-cols-2 gap-6 border-t border-chalk/10 pt-4">
              <div>
                <dt className="font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35">
                  Durasi
                </dt>
                <dd className="mt-1.5 font-display text-[12.5px] text-strip">10 detik</dd>
              </div>
              <div>
                <dt className="font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35">
                  Cooldown
                </dt>
                <dd className="mt-1.5 font-display text-[12.5px] text-strip">30 detik</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            delay={120}
            className="order-1 lg:order-2 lg:sticky lg:top-24 lg:self-start"
          >
            <SkillPanel />
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11.5px] text-chalk/35">
              <span>Rekonstruksi HUD dari dokumen desain.</span>
              <span className="text-chalk/25">Tekan</span>
              <span className="font-display text-[10px] uppercase tracking-[0.14em] text-chalk/55">
                G
              </span>
              <span className="text-chalk/25">atau klik slot untuk mencoba.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
