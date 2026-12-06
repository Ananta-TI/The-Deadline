type KeycapProps = {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
};

export function Keycap({ children, active = false, className = "" }: KeycapProps) {
  return (
    <kbd
      className={`inline-flex h-8 min-w-8 items-center justify-center rounded-[6px] border px-2 font-display text-[12px] font-semibold leading-none shadow-[inset_0_-2px_0_rgba(0,0,0,0.45)] ${
        active
          ? "border-sight/60 bg-sight/10 text-sight"
          : "border-chalk/20 bg-panel text-chalk/85"
      } ${className}`}
    >
      {children}
    </kbd>
  );
}
