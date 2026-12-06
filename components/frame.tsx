import Image from "next/image";

type FrameProps = {
  src: string;
  alt: string;
  className?: string;
  ratioClass?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  captionRight?: string;
  children?: React.ReactNode;
};

function CornerTicks() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-chalk/55" />
      <span className="absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-chalk/55" />
      <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-chalk/55" />
      <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-chalk/55" />
    </span>
  );
}

export function Frame({
  src,
  alt,
  className = "",
  ratioClass = "aspect-[16/10]",
  imageClassName = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  caption,
  captionRight,
  children,
}: FrameProps) {
  return (
    <figure className={className}>
      <div className="relative border border-chalk/15 bg-panel">
        <div className={`relative overflow-hidden ${ratioClass}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover transition-transform duration-[1200ms] ease-out ${imageClassName}`}
          />
          {children}
        </div>
        <CornerTicks />
      </div>
      {caption ? (
        <figcaption className="mt-3 flex items-baseline justify-between gap-6 font-display text-[10px] uppercase tracking-[0.18em] text-chalk/45">
          <span>{caption}</span>
          {captionRight ? (
            <span className="shrink-0 text-chalk/25">{captionRight}</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
