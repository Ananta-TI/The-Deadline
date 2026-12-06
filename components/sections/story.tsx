import Image from "next/image";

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
            <h2 className="mt-5 max-w-[24ch] text-balance font-display text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.05] tracking-[-0.02em] text-chalk">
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

            <figure className="mt-8 border-l-2 border-due/70 pl-5">
              <blockquote className="max-w-[34ch] font-sans text-[20px] italic leading-[1.5] text-chalk/85">
                “Without the Foundation, this academy will—”
              </blockquote>
              <figcaption className="mt-3 font-display text-[9px] uppercase tracking-[0.2em] text-chalk/35">
                Player — kalimat yang tidak pernah selesai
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

        <Reveal delay={80} className="mt-14">
          <div className="flex items-baseline justify-between gap-6 border-b border-chalk/10 pb-3">
            <p className="font-display text-[9px] uppercase tracking-[0.24em] text-chalk/35">
              Tiga potongan pembuka
            </p>
            <p className="font-display text-[9px] uppercase tracking-[0.24em] text-chalk/25">
              Cutscene
            </p>
          </div>
          <ol className="mt-4 grid grid-cols-3 gap-px bg-chalk/12">
            {[
              {
                src: "/media/art-keyboard.png",
                label: "01 — tugas yang tidak selesai",
                alt: "Ilustrasi ungu: tangan di atas keyboard dan layar monitor yang menyala",
              },
              {
                src: "/media/art-shoes.png",
                label: "02 — berjalan keluar",
                alt: "Ilustrasi ungu: kaki dan sepatu berjalan di lantai gelap",
              },
              {
                src: "/media/art-student.png",
                label: "03 — menghadap Foundation",
                alt: "Ilustrasi ungu: punggung seorang murid menghadap bola kristal",
              },
            ].map((shot) => (
              <li key={shot.label} className="bg-night">
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 380px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,18,32,0.55)_100%)]"
                  />
                </div>
                <p className="border-t border-chalk/10 px-2.5 py-2.5 font-display text-[8.5px] uppercase leading-snug tracking-[0.16em] text-chalk/45 sm:px-3 sm:text-[9px]">
                  {shot.label}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
