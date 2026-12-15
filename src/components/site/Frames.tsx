import Image from "next/image";
import type { Img } from "@/data/projects";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  image: Img;
  url?: string;
  tone?: "light" | "dark";
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/** A Safari-style window around a screenshot. */
export function BrowserFrame({
  image,
  url,
  tone = "light",
  className,
  sizes = "(max-width: 1024px) 100vw, 980px",
  preload = false,
}: BrowserFrameProps) {
  const dark = tone === "dark";

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[14px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.06)]",
        dark ? "bg-[#2a2a2c]" : "bg-[#f0f0f2]",
        className,
      )}
    >
      <div className="relative flex h-8 items-center px-3.5 sm:h-9" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <div className="absolute left-1/2 -translate-x-1/2">
            <div
              className={cn(
                "flex h-[22px] items-center gap-1.5 rounded-md px-3 text-[11px] sm:min-w-[260px] sm:justify-center",
                dark ? "bg-[#3a3a3c] text-white/70" : "bg-white text-black/55",
              )}
            >
              <svg viewBox="0 0 10 12" className="h-2.5 w-2.5 opacity-70" fill="currentColor">
                <path d="M8 5V3.5a3 3 0 1 0-6 0V5H1v7h8V5H8ZM3 3.5a2 2 0 1 1 4 0V5H3V3.5Z" />
              </svg>
              <span className="truncate">{url}</span>
            </div>
          </div>
        )}
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={preload}
        className="block h-auto w-full"
      />
    </figure>
  );
}

/** A minimal phone silhouette around a portrait screenshot. */
export function PhoneFrame({ image, className }: { image: Img; className?: string }) {
  return (
    <figure
      className={cn(
        "relative mx-auto w-full max-w-[280px] rounded-[44px] bg-[#1d1d1f] p-[10px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[34px] bg-black">
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black"
        />
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="280px"
          className="block h-auto w-full"
        />
      </div>
    </figure>
  );
}
