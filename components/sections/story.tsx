import { Frame } from "@/components/frame";
import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const beats = [
  {
    index: "01",
    title: "Tidur di tempat yang salah",
    copy: "Tugasmu seharusnya selesai malam ini. Sekarang tinggal lima jam — dan itu pun kalau kamu berhenti membaca buku aneh yang tiba-tiba ada di lantai.",
  },
  {
    index: "02",
    title: "Foundation yang retak",
    copy: "Batu penopang akademi ini pecah di depan matamu. Tanpa Foundation, sekolah ini dan semua yang ada di dalamnya kehilangan pelindungnya.",
  },
  {
    index: "03",
    title: "Satu malam untuk pulang",
    copy: "Kamu punya waktu sampai pukul 05:00. Tidak ada instruksi resmi, tidak ada guru yang menolong. Hanya buku, HUD, dan monster yang ikut menghitung.",
  },
];

export function Story() {
  return (
    <section id="cerita" className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 border-b border-chalk/10 pb-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-16">
          <div>
            <Overline>01 — Awal cerita</Overline>
            <h2 className="mt-5 max-w-[20ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.02em] text-chalk">
              Kamu tertidur di perpustakaan. Kamu bangun di tempat yang salah.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[14.5px] leading-[1.75] text-chalk/55">
            Tidak ada pintu yang terbuka. Hanya satu ruangan kosong, satu
            koridor, dan sebuah Foundation yang berdenyut seperti jantung.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <Reveal>
            <Frame
              src="/media/art-window.png"
              alt="Ilustrasi ungu: seorang murid duduk di meja perpustakaan menatap jendela dan bulan sabit"
              sizes="(max-width: 1024px) 100vw, 560px"
              ratioClass="aspect-[4/3]"
              caption="Perpustakaan, 02:13 — kamu tertidur"
              captionRight="Cutscene"
            />

            <figure className="mt-8 flex gap-5 border-l-2 border-due/70 pl-5">
              <blockquote className="max-w-[34ch] font-sans text-[19px] italic leading-[1.5] text-chalk/85">
                “Without the Foundation, this academy will—”
              </blockquote>
              <figcaption className="mt-auto shrink-0 font-display text-[9px] uppercase tracking-[0.2em] text-chalk/35">
                Player
                <br />
                kalimat terputus
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120}>
            <ol className="flex flex-col">
              {beats.map((beat) => (
                <li
                  key={beat.index}
                  className="grid grid-cols-[36px_1fr] gap-4 border-t border-chalk/10 py-6 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-sight">
                    {beat.index}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold tracking-[0.01em] text-chalk">
                      {beat.title}
                    </h3>
                    <p className="mt-2.5 max-w-[48ch] text-[14.5px] leading-[1.75] text-chalk/55">
                      {beat.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 flex items-start gap-2.5 border-t border-chalk/10 pt-5 font-sans text-[12.5px] leading-relaxed text-chalk/35">
              <span aria-hidden className="mt-[6px] h-[6px] w-[6px] shrink-0 bg-strip" />
              Dialog di halaman ini dikutip langsung dari naskah game.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
