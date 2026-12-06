const links = [
  { href: "#cerita", label: "Awal cerita" },
  { href: "#foundation", label: "Foundation" },
  { href: "#mekanik", label: "Mekanik & HUD" },
  { href: "#monster", label: "Almanak monster" },
  { href: "#ending", label: "Ending" },
  { href: "#tim", label: "Tim" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-chalk/10 bg-night">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-10 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-8 w-8 place-items-center rounded-[6px] border border-due/50 bg-due/10 font-display text-[11px] font-bold text-due"
              >
                TD
              </span>
              <span className="font-display text-[15px] font-semibold text-chalk">
                The Deadline
              </span>
            </div>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-[1.7] text-chalk/40">
              Horor akademi tentang lima jam terakhir sebelum pagi. Sebuah game
              oleh Nexus Team.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="font-display text-[9px] uppercase tracking-[0.24em] text-chalk/30">
              Bagian
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-[12.5px] text-chalk/50 transition-colors hover:text-chalk"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-[9px] uppercase tracking-[0.24em] text-chalk/30">
              Catatan
            </p>
            <p className="mt-3 text-[12.5px] leading-[1.75] text-chalk/40">
              Situs dibangun dengan Next.js 16 dan Tailwind CSS 4. Aset karakter
              dan ilustrasi berasal dari dokumen internal tim; render environment
              dibuat di Blender.
            </p>
            <p className="mt-4 font-display text-[10px] uppercase tracking-[0.18em] text-strip/70">
              Tipografi: Chakra Petch · Hanken Grotesk
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-chalk/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[10px] uppercase tracking-[0.18em] text-chalk/30">
            © 2026 Nexus Team
          </p>
          <a
            href="#atas"
            className="font-display text-[10px] uppercase tracking-[0.18em] text-chalk/45 transition-colors hover:text-chalk"
          >
            Kembali ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
