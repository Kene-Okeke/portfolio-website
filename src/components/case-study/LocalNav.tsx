"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type LocalNavProps = {
  name: string;
  sections: { id: string; label: string }[];
  cta?: { href: string; label: string };
};

/** The sticky product sub-nav found on Apple product pages. */
export function LocalNav({ name, sections, cta }: LocalNavProps) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="glass sticky top-12 z-40 border-b border-black/[0.08]">
      <div className="mx-auto flex h-[52px] max-w-[1024px] items-center justify-between gap-4 px-5">
        <a href="#top" className="truncate text-[19px] font-semibold tracking-[-0.02em] text-ink sm:text-[21px]">
          {name}
        </a>
        <div className="flex items-center gap-5">
          <ul className="hidden items-center gap-5 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={cn(
                    "text-[12px] transition-colors",
                    active === s.id ? "text-ink" : "text-ink/60 hover:text-ink",
                  )}
                  aria-current={active === s.id ? "true" : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          {cta && (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-action px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-action-hover"
            >
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
