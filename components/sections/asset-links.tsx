import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const resources = [
  {
    index: "01",
    label: "Aset",
    title: "Kredit aset",
    description:
      "Sumber aset, audio, dan referensi visual yang dipakai di The Deadline.",
    action: "Buka folder aset",
    href: "https://drive.google.com/drive/folders/1e1kAyMOJuvIrlhVpgci4HvYoNXIKrf76",
  },
  {
    index: "02",
    label: "Build",
    title: "Build Unity & APK",
    description:
      "Folder build game untuk memasang dan mencoba The Deadline di perangkat.",
    action: "Buka folder build",
    href: "https://drive.google.com/drive/folders/1bIVlhqCv6GHtw6__TDuAvwLFTTlqY7N6",
  },
] as const;

function FolderIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2h7.4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AssetLinks() {
  return (
    <section id="berkas" className="relative border-t border-chalk/10 py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Overline>Unduhan</Overline>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Aset &amp; build.
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.7] text-chalk/55">
              Dua folder Google Drive: kredit aset dan build Unity The Deadline.
            </p>
          </div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-chalk/30">
            Google Drive
          </p>
        </Reveal>

        <Reveal
          className="mt-8 grid border-y border-chalk/12 sm:grid-cols-2"
          delay={80}
        >
          {resources.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative flex flex-col justify-between gap-10 p-6 transition-colors duration-300 hover:bg-chalk/[0.035] sm:p-7 ${
                i === 0
                  ? "border-b border-chalk/12 sm:border-b-0 sm:border-r"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4 font-display text-[9px] uppercase tracking-[0.24em]">
                <span className="flex items-center gap-3">
                  <span className="text-strip/80">{item.index}</span>
                  <span className="text-chalk/40">{item.label}</span>
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-chalk/15 text-chalk/60 transition-colors duration-300 group-hover:border-due/40 group-hover:text-due">
                  <FolderIcon className="h-4 w-4" />
                </span>
              </div>

              <div>
                <h3 className="font-display text-[clamp(1.15rem,2vw,1.45rem)] font-semibold leading-[1.2] text-chalk">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[38ch] text-[13.5px] leading-[1.65] text-chalk/50">
                  {item.description}
                </p>
                <p className="mt-4 font-display text-[9px] uppercase tracking-[0.22em] text-chalk/35 transition-colors duration-300 group-hover:text-strip/80">
                  {item.action}{" "}
                  <span aria-hidden className="text-[11px]">
                    ↗
                  </span>
                </p>
              </div>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
