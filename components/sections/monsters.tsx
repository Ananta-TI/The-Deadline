import { Frame } from "@/components/frame";
import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const facts = [
  {
    label: "Pendengaran",
    copy: "Mereka mendengar langkah sebelum melihatmu. Berlari di koridor berarti mengundang mereka.",
  },
  {
    label: "Waktu",
    copy: "Salah satu dari mereka memakai jam sebagai kepala. Jarumnya tidak pernah menunjuk angka yang sama dua kali.",
  },
  {
    label: "Cahaya",
    copy: "Core Sight memperlihatkan jejak mereka — sepuluh detik saja. Selebihnya kamu buta lagi.",
  },
  {
    label: "Pukul lima",
    copy: "Kalau jarum itu sampai di angka lima, permainan selesai untukmu.",
  },
];

export function Monsters() {
  return (
    <section id="monster" className="relative py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 border-b border-chalk/10 pb-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-16">
          <div>
            <Overline tone="due">04 — Almanak</Overline>
            <h2 className="mt-5 max-w-[22ch] text-balance font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Mereka ikut menghitung.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14.5px] leading-[1.75] text-chalk/55">
            Buku itu menyebut mereka hanya sebagai “penghuni”. Tidak punya nama,
            tidak punya wajah yang tetap.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <Frame
            src="/media/art-monster-clock.png"
            alt="Ilustrasi ungu: murid ketakutan dan sosok gelap bermata putih di belakangnya, jam dinding menunjukkan pukul 4:45"
            sizes="(max-width: 1240px) 100vw, 1160px"
            ratioClass="aspect-[16/9]"
            caption="Almanak, halaman 12 — 04:45"
            captionRight="Almanak"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <dl className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-chalk/10 py-5">
                  <dt className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.22em] text-strip">
                    <span aria-hidden className="h-[5px] w-[5px] bg-strip" />
                    {fact.label}
                  </dt>
                  <dd className="mt-2.5 text-[13.5px] leading-[1.75] text-chalk/55">
                    {fact.copy}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-[52ch] text-[13.5px] leading-[1.75] text-chalk/40">
              Kamu tidak bisa melawan mereka. Yang bisa kamu lakukan hanya
              memperbaiki Foundation sebelum jarum jam menyentuh angka lima.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              <Frame
                src="/media/char-player.png"
                alt="Model 3D karakter pemain bergaya chibi dengan rambut pirang dan gaun hitam"
                sizes="(max-width: 1024px) 45vw, 220px"
                ratioClass="aspect-[3/4]"
                imageClassName="bg-[#3b3b3d] object-contain p-1"
                caption="Player"
                captionRight="Model"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,18,32,0.4)_100%)]"
                />
              </Frame>
              <Frame
                src="/media/char-monster.png"
                alt="Model 3D monster berkepala jam dengan tubuh kurus kecokelatan"
                sizes="(max-width: 1024px) 45vw, 220px"
                ratioClass="aspect-[3/4]"
                imageClassName="bg-[#3b3b3d] object-contain p-1"
                caption="Clock head"
                captionRight="Model"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,18,32,0.4)_100%)]"
                />
              </Frame>
            </div>
            <p className="mt-3 font-sans text-[11px] leading-snug text-chalk/30">
              Model 3D dari Blender. Masih pose dasar dan belum di-rig.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
