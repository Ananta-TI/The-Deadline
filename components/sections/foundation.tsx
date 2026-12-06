import { Frame } from "@/components/frame";
import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const states = [
  { tone: "bg-due", label: "Retak", note: "Monster masuk lewat celah" },
  { tone: "bg-sight", label: "Utuh", note: "Semua monster musnah" },
];

export function Foundation() {
  return (
    <section id="foundation" className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 border-b border-chalk/10 pb-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-16">
          <div>
            <Overline>02 — Lore</Overline>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              The Foundation
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14.5px] leading-[1.75] text-chalk/55">
            Satu artefak, dua nasib. Semua yang terjadi malam ini berpusar di
            benda ini.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <Reveal>
            <Frame
              src="/media/art-foundation-close.png"
              alt="Close-up ilustrasi bola kristal merah muda dan ungu yang dijepit cakar emas"
              sizes="(max-width: 1024px) 100vw, 580px"
              ratioClass="aspect-[4/3]"
              caption="Ilustrasi — Foundation utuh"
              captionRight="02 / 09"
            />

            <dl className="mt-8 border-t border-chalk/10">
              {states.map((state) => (
                <div
                  key={state.label}
                  className="flex items-baseline gap-3 border-b border-chalk/10 py-3.5"
                >
                  <span aria-hidden className={`h-2 w-2 shrink-0 ${state.tone}`} />
                  <dt className="w-16 shrink-0 font-display text-[11px] uppercase tracking-[0.16em] text-chalk/80">
                    {state.label}
                  </dt>
                  <dd className="font-sans text-[13px] text-chalk/45">{state.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-5 text-[15px] leading-[1.8] text-chalk/60">
              <p>
                Di tengah akademi berdiri bola kristal setinggi manusia, dijepit
                empat cakar emas. Buku di perpustakaan menyebutnya sebagai alasan
                sekolah ini masih bisa disebut sekolah.
              </p>
              <p>
                Tidak ada satu halaman pun yang menjelaskan siapa pembuatnya.
                Yang tercatat hanya satu hal: ia menahan sesuatu di luar dinding —
                dan malam ini ia retak.
              </p>
            </div>

            <div className="mt-9 border-l-2 border-strip pl-5">
              <p className="font-display text-[10px] uppercase tracking-[0.24em] text-strip">
                Buku yang kamu temukan
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <p className="font-display text-[22px] font-semibold leading-none tracking-[-0.01em] text-chalk">
                  The Foundation
                </p>
                <p className="shrink-0 font-display text-[9.5px] uppercase tracking-[0.16em] text-chalk/30">
                  hlm. 1–4
                </p>
              </div>
              <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.75] text-chalk/55">
                Kenapa dibuat, dari mana asalnya, kenapa penting. Tiga halaman
                yang menjelaskan semuanya — kecuali kenapa buku ini ada di lantai
                ruanganmu.
              </p>

              <ul className="mt-5 space-y-3">
                <li className="flex gap-3">
                  <span className="shrink-0 font-display text-[10px] uppercase tracking-[0.14em] text-chalk/30">
                    hlm. 2
                  </span>
                  <p className="text-[13px] leading-snug text-chalk/55">
                    Almanak monster: jenis, kebiasaan, dan cara menghindarinya.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 font-display text-[10px] uppercase tracking-[0.14em] text-chalk/30">
                    hlm. 3
                  </span>
                  <p className="text-[13px] leading-snug text-chalk/55">
                    Gambar mata berjudul “Heightened Sight”. Sisanya coretan yang
                    tidak terbaca.
                  </p>
                </li>
              </ul>

              <a
                href="#monster"
                className="mt-5 inline-flex items-center gap-2 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-sight underline-offset-4 hover:underline"
              >
                Buka halaman almanak
                <span aria-hidden>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
