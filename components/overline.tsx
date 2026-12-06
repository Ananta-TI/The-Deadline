type OverlineProps = {
  children: React.ReactNode;
  tone?: "strip" | "due" | "sight";
  className?: string;
};

const tones = {
  strip: { text: "text-strip", mark: "bg-strip" },
  due: { text: "text-due", mark: "bg-due" },
  sight: { text: "text-sight", mark: "bg-sight" },
} as const;

export function Overline({ children, tone = "strip", className = "" }: OverlineProps) {
  const t = tones[tone];
  return (
    <p
      className={`flex items-center gap-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.24em] ${t.text} ${className}`}
    >
      <span aria-hidden className={`h-[6px] w-[6px] shrink-0 ${t.mark}`} />
      {children}
    </p>
  );
}
