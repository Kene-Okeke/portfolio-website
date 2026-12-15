"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds */
  delay?: number;
  /** Distance travelled, in px */
  y?: number;
  as?: "div" | "section" | "li" | "header";
};

/**
 * Fades and lifts content in as it scrolls into view, the way Apple's pages do.
 *
 * Progressive enhancement: content is only hidden once the `js` class is on
 * <html> (see layout), so it is always visible without JavaScript, to crawlers,
 * and immediately for people who prefer reduced motion (see globals.css).
 */
export function Reveal({ children, className, delay = 0, y = 28, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-reveal=""
      className={className}
      style={{ "--reveal-y": `${y}px`, "--reveal-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
