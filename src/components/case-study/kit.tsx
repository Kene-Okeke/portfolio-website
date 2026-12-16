"use client";

/**
 * Building blocks shared by the interactive case studies.
 * Visual language follows the Shop Eleven case study: dark panels,
 * hairline borders, small uppercase labels, red accent.
 */

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn("mb-12 md:mb-16 last:mb-0 scroll-mt-8", className)}
    >
      {children}
    </motion.section>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        <BackLink className="mb-8" />
        {children}
      </div>
    </div>
  );
}

export function BackLink({ className }: { className?: string }) {
  return (
    <Link
      href="/#projects"
      className={cn(
        "inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded",
        className,
      )}
    >
      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
      Back to Projects
    </Link>
  );
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-[10px] font-semibold tracking-[0.15em] text-muted uppercase", className)}>
      {children}
    </p>
  );
}

export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("space-y-4 text-sm text-muted leading-relaxed", className)}>{children}</div>;
}

export function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-panel/80 p-4 backdrop-blur-sm">
      <Label className="mb-1.5">{label}</Label>
      <p className="text-sm text-foreground leading-snug">{value}</p>
    </div>
  );
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2 sm:grid-cols-2 text-sm text-muted", className)} role="list">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

type HeroProps = {
  name: string;
  tagline: string;
  description: string;
  meta: { label: string; value: string }[];
  visual: React.ReactNode;
  links?: { live?: string; github?: string };
};

export function Hero({ name, tagline, description, meta, visual, links }: HeroProps) {
  return (
    <Section>
      <div className="rounded-xl border border-border bg-panel/90 overflow-hidden">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-0">
          <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-accent uppercase mb-4">Case Study</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">{name}</h1>
            <p className="mt-2 text-sm md:text-base font-medium tracking-wide text-muted uppercase">{tagline}</p>
            <p className="mt-5 text-sm md:text-base text-muted leading-relaxed max-w-xl">{description}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {meta.map((m) => (
                <MetaCard key={m.label} label={m.label} value={m.value} />
              ))}
            </div>
            {links && (
              <div className="mt-6 flex flex-wrap gap-3">
                {links.live && (
                  <Button href={links.live} external variant="primary" size="sm">
                    Live site <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}
                {links.github && (
                  <Button href={links.github} external variant="secondary" size="sm">
                    Source on GitHub
                  </Button>
                )}
              </div>
            )}
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-border bg-background/40 p-4 md:p-6 flex items-center justify-center">
            {visual}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Numbers                                                             */
/* ------------------------------------------------------------------ */

export function Snapshot({ items }: { items: { number: string; title: string; description: string }[] }) {
  return (
    <Section>
      <CardHeader title="Project Snapshot" />
      <div className={cn("grid gap-4 sm:grid-cols-2", items.length >= 5 ? "lg:grid-cols-3 xl:grid-cols-5" : "lg:grid-cols-4")}>
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
          >
            <Card className="h-full hover:border-border-hover transition-colors">
              <p className="font-mono text-2xl text-accent/80 mb-3">{item.number}</p>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-foreground uppercase mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Frames                                                              */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; alt: string; width: number; height: number };

export function BrowserFrame({
  shot,
  url,
  className,
  sizes = "(max-width: 1024px) 100vw, 900px",
  preload,
  children,
}: {
  shot?: Shot;
  url?: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <figure className={cn("w-full overflow-hidden rounded-lg border border-border bg-panel shadow-2xl shadow-black/40", className)}>
      <div className="flex h-8 items-center gap-3 border-b border-border bg-background/60 px-3" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        {url && (
          <div className="mx-auto flex h-5 max-w-[60%] items-center rounded bg-panel px-3 font-mono text-[10px] text-muted truncate">
            {url}
          </div>
        )}
      </div>
      {shot ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          preload={preload}
          className="block h-auto w-full"
        />
      ) : (
        children
      )}
    </figure>
  );
}

export function PhoneFrame({
  shot,
  label,
  className,
  frameClassName,
}: {
  shot: Shot;
  label?: string;
  className?: string;
  frameClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className={cn("w-[180px] sm:w-[200px] rounded-[1.75rem] border border-border bg-panel p-2 shadow-lg shadow-black/30", frameClassName)}>
        <div className="overflow-hidden rounded-[1.25rem] border border-border/60">
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="200px" className="block h-auto w-full" />
        </div>
      </div>
      {label && <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted">{label}</p>}
    </div>
  );
}

/** A tall screenshot inside a browser window that slowly scrolls itself when on screen. */
export function ScrollShot({
  shot,
  url,
  viewport = 420,
  duration = 18,
}: {
  shot: Shot;
  url?: string;
  viewport?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();

  return (
    <BrowserFrame url={url}>
      <div ref={ref} className="group relative overflow-hidden" style={{ height: viewport }}>
        <div
          className={cn("will-change-transform", !reduce && inView && "animate-[scrollshot_var(--d)_ease-in-out_infinite_alternate] group-hover:[animation-play-state:paused]")}
          style={{ "--d": `${duration}s`, "--travel": `calc(-100% + ${viewport}px)` } as React.CSSProperties}
        >
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 768px) 100vw, 560px" className="block h-auto w-full" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-panel to-transparent" aria-hidden="true" />
      </div>
    </BrowserFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Flow diagram with animated arrows                                   */
/* ------------------------------------------------------------------ */

export type FlowStep = { label: string; sub?: string; icon?: React.ElementType };

/** Animated arrow: a dashed line with a pulse travelling along it. */
export function FlowArrow({ vertical, active = true, className }: { vertical?: boolean; active?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center shrink-0",
        vertical ? "h-8 w-full" : "w-8 self-stretch md:w-10",
        className,
      )}
    >
      <div
        className={cn(
          "absolute border-dashed border-border-hover",
          vertical ? "left-1/2 top-0 h-full -translate-x-1/2 border-l" : "top-1/2 left-0 w-full -translate-y-1/2 border-t",
        )}
      />
      {active && !reduce && (
        <span
          className={cn(
            "absolute h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(239,68,68,0.6)]",
            vertical ? "left-1/2 -translate-x-1/2 animate-[pulse-y_1.6s_linear_infinite]" : "top-1/2 -translate-y-1/2 animate-[pulse-x_1.6s_linear_infinite]",
          )}
        />
      )}
      <span
        className={cn(
          "absolute text-[10px] text-border-hover",
          vertical ? "bottom-[-4px] left-1/2 -translate-x-1/2 rotate-90" : "right-[-3px] top-1/2 -translate-y-1/2",
        )}
      >
        ▶
      </span>
    </div>
  );
}

/** A row of steps joined by animated arrows. The highlighted step cycles on its own. */
export function FlowDiagram({
  steps,
  active,
  onSelect,
  auto = true,
  interval = 1800,
}: {
  steps: FlowStep[];
  active?: number;
  onSelect?: (i: number) => void;
  auto?: boolean;
  interval?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const current = active ?? tick % steps.length;

  useEffect(() => {
    if (active !== undefined || !auto || !inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), interval);
    return () => window.clearInterval(id);
  }, [active, auto, inView, reduce, interval]);

  return (
    <div ref={ref} className="flex flex-col items-stretch md:flex-row md:items-stretch">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const on = i === current;
        const done = i < current;
        const Tag = onSelect ? "button" : "div";
        return (
          <Fragment key={step.label}>
            <Tag
              {...(onSelect ? { type: "button" as const, onClick: () => onSelect(i), "aria-pressed": on } : {})}
              className={cn(
                "relative flex-1 rounded-lg border px-3 py-3 text-left transition-all duration-500 md:min-w-0",
                on
                  ? "border-accent/60 bg-accent/10 shadow-[0_0_24px_-6px_rgba(239,68,68,0.45)]"
                  : done
                    ? "border-border-hover bg-panel"
                    : "border-border bg-background",
                onSelect && "cursor-pointer hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              )}
            >
              <div className="flex items-center gap-2">
                {Icon ? (
                  <Icon className={cn("h-3.5 w-3.5 shrink-0", on ? "text-accent" : "text-muted")} aria-hidden="true" />
                ) : (
                  <span className={cn("font-mono text-[10px]", on ? "text-accent" : "text-muted")}>{String(i + 1).padStart(2, "0")}</span>
                )}
                <p className={cn("text-[11px] font-semibold tracking-[0.1em] uppercase truncate", on ? "text-foreground" : "text-muted")}>
                  {step.label}
                </p>
              </div>
              {step.sub && <p className="mt-1.5 text-xs text-muted leading-snug">{step.sub}</p>}
            </Tag>
            {i < steps.length - 1 && (
              <>
                <FlowArrow className="hidden md:flex" active={i === current || i + 1 === current} />
                <FlowArrow vertical className="md:hidden" active={i === current || i + 1 === current} />
              </>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Code                                                                */
/* ------------------------------------------------------------------ */

const KEYWORDS = new Set([
  "from", "import", "class", "def", "return", "None", "True", "False", "if", "elif", "else", "for", "in", "not", "and", "or",
  "raise", "try", "except", "with", "as", "is", "lambda", "while", "async", "await",
  "namespace", "use", "protected", "private", "public", "function", "new", "const", "let", "var", "this", "export", "default",
  "model", "enum", "generator", "datasource", "typeof", "throw", "catch",
]);

type Token = { text: string; kind: "plain" | "string" | "comment" | "keyword" | "type" | "number" | "var" | "decorator" };

const PATTERN =
  /("""[\s\S]*?"""|`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|#[^\n]*|\/\/[^\n]*|@{1,2}\w+|\$\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(PATTERN)) {
    const index = m.index ?? 0;
    if (index > last) tokens.push({ text: code.slice(last, index), kind: "plain" });
    const text = m[0];
    let kind: Token["kind"] = "plain";
    if (/^["'`]/.test(text)) kind = "string";
    else if (text.startsWith("#") || text.startsWith("//")) kind = "comment";
    else if (text.startsWith("@")) kind = "decorator";
    else if (text.startsWith("$")) kind = "var";
    else if (/^\d/.test(text)) kind = "number";
    else if (KEYWORDS.has(text)) kind = "keyword";
    else if (/^[A-Z]/.test(text)) kind = "type";
    tokens.push({ text, kind });
    last = index + text.length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), kind: "plain" });
  return tokens;
}

const TOKEN_COLORS: Record<Token["kind"], string> = {
  plain: "",
  string: "text-amber-300/90",
  comment: "text-muted italic",
  keyword: "text-accent",
  type: "text-sky-300",
  number: "text-violet-300",
  var: "text-rose-200",
  decorator: "text-violet-300",
};

/** Splits highlighted tokens into lines so each line can be styled on its own. */
function toLines(code: string): Token[][] {
  const lines: Token[][] = [[]];
  for (const token of tokenize(code)) {
    const parts = token.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ text: part, kind: token.kind });
    });
  }
  return lines;
}

/** Point at a line by number, or by a piece of text on that line. */
export type Note = { line?: number; match?: string; text: string };

function findLine(lines: string[], target: number | string): number {
  if (typeof target === "number") return target;
  const i = lines.findIndex((l) => l.includes(target));
  return i === -1 ? -1 : i + 1;
}

const LINE_H = 22;

/**
 * A code window. Highlighted lines light up one after another when it scrolls
 * into view, and notes point at their line with an arrow.
 */
export function CodeWindow({
  filename,
  code,
  highlight = [],
  notes = [],
  language,
  className,
  maxHeight,
  notesBelow,
}: {
  filename: string;
  code: string;
  highlight?: (number | string)[];
  notes?: Note[];
  language?: string;
  className?: string;
  maxHeight?: number;
  /** Always list notes under the code, for narrow placements. */
  notesBelow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const source = code.replace(/\n$/, "");
  const raw = source.split("\n");
  const lines = toLines(source);
  const shown = inView || reduce;
  const hiLines = highlight.map((h) => findLine(raw, h)).filter((n) => n > 0);
  const placed = notes
    .map((n) => ({ ...n, at: findLine(raw, n.line ?? n.match ?? "") }))
    .filter((n) => n.at > 0);

  return (
    <div ref={ref} className={cn("rounded-lg border border-border bg-background overflow-hidden", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border bg-panel px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
          </div>
          <p className="truncate font-mono text-[11px] text-foreground">{filename}</p>
        </div>
        {language && <p className="text-[10px] uppercase tracking-[0.12em] text-muted shrink-0">{language}</p>}
      </div>
      <div className={cn("grid", placed.length > 0 && !notesBelow && "xl:grid-cols-[minmax(0,1fr)_250px]")}>
        <div className="overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
          <pre className="py-3 font-mono text-[12px] text-foreground/90" style={{ lineHeight: `${LINE_H}px` }}>
            <code>
              {lines.map((tokens, i) => {
                const n = i + 1;
                const hi = hiLines.includes(n);
                const order = hiLines.indexOf(n);
                return (
                  <div
                    key={i}
                    className={cn(
                      "relative flex min-w-max pr-6 transition-colors duration-700",
                      hi && shown ? "bg-accent/[0.08]" : undefined,
                    )}
                    style={{ transitionDelay: hi ? `${order * 120}ms` : undefined }}
                  >
                    <span
                      className={cn(
                        "absolute left-0 top-0 h-full w-[2px] transition-opacity duration-700",
                        hi && shown ? "bg-accent opacity-100" : "opacity-0",
                      )}
                      style={{ transitionDelay: hi ? `${order * 120}ms` : undefined }}
                      aria-hidden="true"
                    />
                    <span className="w-10 shrink-0 select-none pr-3 text-right text-muted/50" aria-hidden="true">
                      {n}
                    </span>
                    <span className="whitespace-pre">
                      {tokens.map((t, j) =>
                        t.kind === "plain" ? <Fragment key={j}>{t.text}</Fragment> : <span key={j} className={TOKEN_COLORS[t.kind]}>{t.text}</span>,
                      )}
                      {tokens.length === 0 && " "}
                    </span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>

        {placed.length > 0 && (
          <>
            {/* Wide screens: callouts aligned to their line, with an arrow */}
            {!notesBelow && (
            <div className="relative hidden border-l border-border bg-panel/40 xl:block" style={{ minHeight: lines.length * LINE_H + 24 }}>
              {placed.map((note, i) => (
                <motion.div
                  key={note.at}
                  initial={{ opacity: 0, x: 12 }}
                  animate={shown ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.25 }}
                  className="absolute left-0 right-3 flex items-start gap-2"
                  style={{ top: 12 + (note.at - 1) * LINE_H - 2 }}
                >
                  <span className="mt-[9px] flex items-center text-accent" aria-hidden="true">
                    <span className="text-[9px]">◀</span>
                    <span className="h-px w-5 bg-accent/70" />
                  </span>
                  <p className="rounded-md border border-accent/30 bg-background px-2.5 py-1.5 text-[11px] leading-snug text-foreground/90">
                    <span className="mr-1.5 font-mono text-accent">L{note.at}</span>
                    {note.text}
                  </p>
                </motion.div>
              ))}
            </div>
            )}
            {/* Narrow screens: numbered notes under the code */}
            <ol className={cn("space-y-2 border-t border-border bg-panel/40 p-4", !notesBelow && "xl:hidden")}>
              {placed.map((note) => (
                <li key={note.at} className="flex gap-2 text-xs text-muted">
                  <span className="font-mono text-accent shrink-0">L{note.at}</span>
                  {note.text}
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Terminal                                                            */
/* ------------------------------------------------------------------ */

export type TermLine = { tag: string; text: string; tone?: "ok" | "ai" | "live" | "warn" | "err" };

const TONE: Record<NonNullable<TermLine["tone"]>, string> = {
  ok: "text-emerald-400",
  ai: "text-violet-300",
  live: "text-foreground font-semibold underline decoration-accent underline-offset-4",
  warn: "text-amber-300",
  err: "text-accent",
};

/** A build log that prints itself line by line once it is visible, then loops. */
export function Terminal({
  lines,
  title,
  className,
  speed = 520,
  loop = true,
}: {
  lines: TermLine[];
  title: string;
  className?: string;
  speed?: number;
  loop?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const shown = reduce ? lines.length : step;

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s < lines.length + 6) return s + 1;
        return loop ? 0 : s;
      });
    }, speed);
    return () => window.clearInterval(id);
  }, [inView, reduce, lines.length, speed, loop]);

  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-lg border border-border bg-[#0b0b0c] shadow-2xl shadow-black/50", className)}>
      <div className="flex h-8 items-center gap-1.5 border-b border-border px-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[10px] text-muted">{title}</span>
      </div>
      <div className="p-4 font-mono text-[11px] leading-[1.8] sm:text-[12px]" role="log" aria-label={title}>
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn("flex gap-3 transition-all duration-300", i < shown ? "opacity-100" : "opacity-0 translate-y-1")}
          >
            <span className="w-14 shrink-0 text-sky-400">{line.tag}</span>
            <span className={cn("min-w-0 break-words text-foreground/80", line.tone && TONE[line.tone])}>{line.text}</span>
          </div>
        ))}
        <div className="flex gap-3" aria-hidden="true">
          <span className="w-14 shrink-0 text-muted/50">{shown >= lines.length ? "done" : "…"}</span>
          <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-foreground/70 animate-[blink_1s_steps(1)_infinite]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stack + closing                                                     */
/* ------------------------------------------------------------------ */

export function StackLayers({ layers }: { layers: { label: string; items: string[] }[] }) {
  return (
    <Section>
      <CardHeader title="Architecture / Tech Stack" />
      <div className={cn("grid gap-4 sm:grid-cols-2", layers.length >= 5 ? "lg:grid-cols-3 xl:grid-cols-5" : "lg:grid-cols-4")}>
        {layers.map((layer) => (
          <Card key={layer.label} className="hover:border-border-hover transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
              <Label>{layer.label}</Label>
            </div>
            <ul className="space-y-2" role="list">
              {layer.items.map((item) => (
                <li key={item} className="rounded border border-border bg-background px-2.5 py-1.5 text-xs font-mono text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function Closing({
  name,
  headline,
  live,
  github,
  liveLabel = "View Live Site",
  githubLabel = "View Source Code",
}: {
  name: string;
  headline: string;
  live?: string;
  github?: string;
  liveLabel?: string;
  githubLabel?: string;
}) {
  return (
    <Section>
      <Card className="text-center">
        <Label className="tracking-[0.2em] mb-2">{name}</Label>
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">{headline}</h2>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {live && (
            <Button href={live} external variant="primary">
              {liveLabel}
            </Button>
          )}
          {github && (
            <Button href={github} external variant="secondary">
              {githubLabel}
            </Button>
          )}
        </div>
        <BackLink className="mt-8" />
      </Card>
    </Section>
  );
}
