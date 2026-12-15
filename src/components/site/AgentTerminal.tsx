"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Line = { stage: string; text: string; tone?: "ok" | "ai" | "live" };

// An illustrative run: a full-stack ZIP going through each stage of the agent.
const LINES: Line[] = [
  { stage: "inspect", text: "my-app.zip · 2 apps found · web/ (vite) · api/ (fastapi)" },
  { stage: "plan", text: "web  node 22 · pnpm · vite build → dist · confidence high" },
  { stage: "plan", text: "api  python 3.12 · uv · port 8000 · start_command unknown" },
  { stage: "llm", text: "api  filled start_command: uvicorn main:app --host 0.0.0.0", tone: "ai" },
  { stage: "render", text: "Dockerfile · .dockerignore · ARG VITE_API_URL" },
  { stage: "build", text: "web ✓ 41s · api ✓ 33s", tone: "ok" },
  { stage: "verify", text: "GET / 200 · GET /api/health 200", tone: "ok" },
  { stage: "live", text: "https://my-app.vibedeploy.org", tone: "live" },
];

export function AgentTerminal({ className, compact = false }: { className?: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  // With reduced motion, show the finished log at once instead of animating it
  const shown = reduce && inView ? LINES.length : step;

  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= LINES.length) window.clearInterval(id);
    }, 520);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const done = shown >= LINES.length;

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-[14px] bg-[#0b0b0c] text-left shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)]",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.06] px-3.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-white/40">vibe-agent · build log</span>
      </div>
      <div
        className={cn(
          "font-mono leading-[1.75] text-white/80",
          compact ? "p-4 text-[11px] sm:text-[12px]" : "p-5 text-[12px] sm:p-6 sm:text-[13.5px]",
        )}
        role="img"
        aria-label="Build log: the agent finds a Vite frontend and a FastAPI backend in a ZIP, plans both, uses the LLM to fill one unknown start command, renders Dockerfiles, builds, health-checks and goes live."
      >
        {LINES.map((line, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-3 transition-all duration-500",
              i < shown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
            aria-hidden="true"
          >
            <span
              className={cn(
                "w-[58px] shrink-0",
                line.tone === "ai" ? "text-[#bf5af2]" : line.tone === "live" ? "text-[#30d158]" : "text-[#2997ff]",
              )}
            >
              {line.stage}
            </span>
            <span
              className={cn(
                "min-w-0 break-words",
                line.tone === "ok" && "text-[#30d158]",
                line.tone === "ai" && "text-[#d0a8ff]",
                line.tone === "live" && "font-semibold text-white underline decoration-[#30d158] underline-offset-4",
              )}
            >
              {line.text}
            </span>
          </div>
        ))}
        <div className="mt-1 flex gap-3" aria-hidden="true">
          <span className="w-[58px] shrink-0 text-white/30">{done ? "done" : "…"}</span>
          <span className="caret inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-white/70" />
        </div>
      </div>
    </div>
  );
}
