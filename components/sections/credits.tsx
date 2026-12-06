import { Overline } from "@/components/overline";
import { Reveal } from "@/components/reveal";

const team = [
  {
    initials: "DC",
    name: "Deni Dwi Cahyono",
    role: "Game Programmer & Game 3D Artist",
  },
  {
    initials: "NA",
    name: "Nasywa Azizah",
    role: "Game Programmer & Game Designer",
  },
  {
    initials: "R",
    name: "Raymond",
    role: "QA + Documentation",
  },
  {
    initials: "EF",
    name: "Elen Fransiska",
    role: "UI/UX Designer",
  },
  {
    initials: "AP",
    name: "Aqeela Noer Faiza Pulungan",
    role: "Game 2D Artist & Storyline",
  },
];

export function Credits() {
  return (
    <section id="tim" className="relative border-t border-chalk/10 py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-10">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Overline>06 — Tim</Overline>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Nexus Team
            </h2>
            <p className="mt-4 max-w-[52ch] text-[14.5px] leading-[1.75] text-chalk/55">
              Lima orang, satu deadline, dan satu game tentang deadline.
            </p>
          </div>
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-chalk/30">
            A game by Nexus Team
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {team.map((member, i) => (
            <Reveal as="li" key={member.name} delay={i * 60}>
              <div className="group h-full border border-chalk/12 bg-panel/35 p-4 transition-colors duration-300 hover:border-chalk/25">
                <p className="border-b border-chalk/10 pb-2 font-display text-[8.5px] uppercase tracking-[0.26em] text-strip/80">
                  Nexus Team
                </p>
                <div className="mt-4 grid h-[62px] w-[62px] place-items-center bg-[#e7e3da] font-display text-[20px] font-bold tracking-[-0.02em] text-night">
                  {member.initials}
                </div>
                <p className="mt-4 font-display text-[14px] font-semibold leading-[1.35] text-chalk">
                  {member.name}
                </p>
                <p className="mt-2 font-display text-[8.5px] uppercase leading-[1.7] tracking-[0.14em] text-strip/85">
                  {member.role}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-2 border-t border-chalk/10 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-display text-[10px] uppercase tracking-[0.22em] text-strip/80">
              Special thanks
            </p>
            <p className="font-sans text-[13.5px] italic text-chalk/45">
              Terima kasih untuk semua yang mendukung perjalanan ini.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
