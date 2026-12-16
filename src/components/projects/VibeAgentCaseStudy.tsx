"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Bot,
  Boxes,
  Check,
  FileCode2,
  FolderSearch,
  Hammer,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import {
  Closing,
  CodeWindow,
  FlowArrow,
  FlowDiagram,
  Hero,
  Label,
  PageShell,
  Prose,
  Section,
  Snapshot,
  StackLayers,
  Terminal,
  type TermLine,
} from "@/components/case-study/kit";
import { vaBuildPlan, vaCheckFix, vaFixLoop, vaInspector, vaLlmCheck, vaPlanner, vaRender } from "@/data/case-code";
import { cn } from "@/lib/utils";

const GITHUB = "https://github.com/Kene-Okeke/vibe-agent";
const LIVE = "https://vibedeploy.org";

/* ------------------------------------------------------------------ */

const heroLog: TermLine[] = [
  { tag: "upload", text: "my-app.zip · 46 files" },
  { tag: "inspect", text: "found 1 app → web/ (node)" },
  { tag: "plan", text: "framework=vite · pm=npm · lockfile ✓" },
  { tag: "plan", text: "start_command = UNKNOWN", tone: "warn" },
  { tag: "llm", text: "filled start_command · checked ✓", tone: "ai" },
  { tag: "render", text: "Dockerfile: node → caddy:2-alpine" },
  { tag: "build", text: "attempt 1/3 … failed (missing output dir)", tone: "err" },
  { tag: "fix", text: "plan fix: output_dir = dist · auto-applied", tone: "ai" },
  { tag: "build", text: "attempt 2/3 … image built", tone: "ok" },
  { tag: "verify", text: "GET / → 200 OK", tone: "ok" },
  { tag: "live", text: "my-app.vibedeploy.org", tone: "live" },
];

/* ------------------------------------------------------------------ */
/* 1. Pipeline explorer                                                */
/* ------------------------------------------------------------------ */

const stages = [
  {
    label: "Inspect",
    sub: "Read the ZIP safely",
    icon: FolderSearch,
    file: "src/vibe_agent/inspector/inspector.py",
    code: vaInspector,
    title: "Nothing is trusted, starting with the ZIP itself",
    body: "Before a single file is read, the archive is measured. Junk folders (node_modules, .git, virtualenvs) are skipped, and anything too big, too full or trying to escape the folder is turned away.",
    highlight: ["MAX_FILES = 2000", "MAX_TOTAL_SIZE", 'name.startswith("/")', '".." in name.split'],
    notes: [
      { match: "MAX_FILES = 2000", text: "Hard limits, checked before anything is unpacked." },
      { match: "is_never_needed", text: "node_modules, .git, .venv never count toward the limits." },
      { match: 'name.startswith("/")', text: "Zip-slip guard: absolute paths are rejected…" },
      { match: '".." in name.split', text: "…and so is any path that climbs out with “..”." },
    ],
  },
  {
    label: "Plan",
    sub: "Rules decide first",
    icon: ScrollText,
    file: "src/vibe_agent/generator/planner.py",
    code: vaPlanner,
    title: "Deterministic rules write the plan",
    body: "Framework, package manager, install, build and start commands are all detected by plain code. Only the fields the rules could not decide are marked UNKNOWN, and only those ever reach the model.",
    highlight: ["detect_framework", "unknowns.append", 'confidence = "high"', "fill_unknowns_with_llm(", 'confidence = "medium"'],
    notes: [
      { match: "detect_framework", text: "Rules run first, every time." },
      { match: "unknowns.append", text: "Gaps are collected, never guessed." },
      { match: "fill_unknowns_with_llm(", text: "The LLM is only called when there are gaps…" },
      { match: 'confidence = "medium"', text: "…and the plan honestly records that it was helped." },
    ],
  },
  {
    label: "Fill gaps",
    sub: "LLM, then validate",
    icon: Bot,
    file: "src/vibe_agent/generator/planner.py",
    code: vaLlmCheck,
    title: "The model answers. The code decides whether to believe it.",
    body: "Gemini runs at temperature 0 in JSON mode. Its reply is filtered down to the fields that were asked for, and a start command has to be production-safe and point at a file that really exists.",
    highlight: ["for name in unknowns", "is_dev_command", "start_file_exists", "answers | checked"],
    notes: [
      { match: "for name in unknowns", text: "Extra keys from the model are dropped here." },
      { match: "is_dev_command", text: "“npm run dev” in production? Rejected." },
      { match: "start_file_exists", text: "A made-up entry file is caught before Docker sees it." },
      { match: "answers | checked", text: "Rule answers win; the model only fills holes." },
    ],
  },
  {
    label: "Render",
    sub: "Write the Dockerfile",
    icon: FileCode2,
    file: "src/vibe_agent/generator/render.py",
    code: vaRender,
    title: "A typed plan becomes a real Dockerfile",
    body: "Each framework has its own renderer. A Vite app is built with Node in one stage, and only the compiled files ship in a small Caddy image that serves the single-page app.",
    highlight: ["AS build", "RUN {plan.install_command}", "FROM caddy:2-alpine", "COPY --from=build"],
    notes: [
      { match: "AS build", text: "Stage 1: Node installs and builds." },
      { match: "FROM caddy:2-alpine", text: "Stage 2: a tiny web server, no Node at all." },
      { match: "COPY --from=build", text: "Only the build output crosses over." },
    ],
  },
  {
    label: "Build & fix",
    sub: "Up to 3 attempts",
    icon: Hammer,
    file: "src/vibe_agent/fixer/loop.py",
    code: vaFixLoop,
    title: "When a build fails, it repairs itself, within limits",
    body: "The failing log is trimmed and scrubbed, the relevant files are picked, and the model proposes a fix. Plan fixes are applied and retried automatically. Changes to the user's code wait for a human.",
    highlight: ["MAX_ATTEMPTS = 3", "check_fix(fix", 'fix.kind == "plan"', "if not approve(fix)"],
    notes: [
      { match: "MAX_ATTEMPTS = 3", text: "Bounded: it never loops forever." },
      { match: "trimmed = clean_log", text: "Logs are trimmed and scrubbed before any model sees them." },
      { match: "check_fix(fix", text: "Every suggestion is validated against real files." },
      { match: "if not approve(fix)", text: "Code edits need a human yes." },
    ],
  },
];

function PipelineExplorer() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const reduce = useReducedMotion();
  const stage = stages[active];

  useEffect(() => {
    if (touched || !inView || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % stages.length), 7000);
    return () => window.clearInterval(id);
  }, [touched, inView, reduce]);

  return (
    <div ref={ref}>
      <FlowDiagram
        steps={stages}
        active={active}
        onSelect={(i) => {
          setTouched(true);
          setActive(i);
        }}
      />
      <p className="mt-3 text-[11px] text-muted">
        {touched ? "Showing the stage you picked." : "Tap any stage to open its code. It also walks through on its own."}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-6 space-y-5"
        >
          <div className="grid gap-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
            <div>
              <p className="font-mono text-xs text-accent mb-2">Stage {String(active + 1).padStart(2, "0")}</p>
              <h3 className="text-lg font-semibold text-foreground leading-snug">{stage.title}</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed md:pt-6">{stage.body}</p>
          </div>
          <CodeWindow filename={stage.file} language="python" code={stage.code} highlight={stage.highlight} notes={stage.notes} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Manifest → BuildPlan                                             */
/* ------------------------------------------------------------------ */

type PlanRow = { key: string; value: string; by: "rules" | "llm" };

const manifestRows = [
  ["folder", "web/"],
  ["app_type", "node"],
  ["markers", "package.json, index.html"],
  ["lockfile", "package-lock.json"],
  ["scripts.build", "vite build"],
  ["scripts.start", "—"],
];

const planRows: PlanRow[] = [
  { key: "framework", value: '"vite"', by: "rules" },
  { key: "package_manager", value: '"npm"', by: "rules" },
  { key: "install_command", value: '"npm ci"', by: "rules" },
  { key: "build_command", value: '"npm run build"', by: "rules" },
  { key: "output_dir", value: '"dist"', by: "rules" },
  { key: "port", value: "80", by: "rules" },
];

function PlanMorph() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const total = planRows.length + 4;
  const s = reduce ? total : step;

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setStep((v) => (v >= total + 3 ? 0 : v + 1)), 650);
    return () => window.clearInterval(id);
  }, [inView, reduce, total]);

  const rulesDone = s >= planRows.length;
  const unknownShown = s >= planRows.length + 1;
  const llmFilled = s >= planRows.length + 3;

  return (
    <div ref={ref} className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1.2fr]">
      {/* Manifest */}
      <div className="rounded-lg border border-border bg-background p-4">
        <div className="mb-3 flex items-center justify-between">
          <Label>Manifest</Label>
          <span className="font-mono text-[10px] text-muted">what the inspector saw</span>
        </div>
        <dl className="space-y-1.5 font-mono text-[12px]">
          {manifestRows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 rounded border border-border/60 bg-panel/60 px-2.5 py-1.5">
              <dt className="text-sky-300">{k}</dt>
              <dd className={cn("truncate text-right", v === "—" ? "text-muted" : "text-amber-300/90")}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 py-2">
        <FlowArrow className="hidden lg:flex w-16" />
        <FlowArrow vertical className="lg:hidden" />
        <span className="font-mono text-[10px] text-muted">planner</span>
      </div>

      {/* BuildPlan */}
      <div className="rounded-lg border border-border bg-background p-4">
        <div className="mb-3 flex items-center justify-between">
          <Label>BuildPlan</Label>
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors duration-500",
              llmFilled ? "border-amber-300/40 text-amber-300" : rulesDone ? "border-emerald-400/40 text-emerald-400" : "border-border text-muted",
            )}
          >
            confidence: {llmFilled ? '"medium"' : rulesDone ? '"high"' : "…"}
          </span>
        </div>
        <div className="space-y-1.5 font-mono text-[12px]">
          {planRows.map((row, i) => (
            <div
              key={row.key}
              className={cn(
                "flex items-center justify-between gap-3 rounded border px-2.5 py-1.5 transition-all duration-500",
                i < s ? "border-border/60 bg-panel/60 opacity-100" : "border-transparent opacity-20",
              )}
            >
              <span className="text-sky-300">{row.key}</span>
              <span className="flex items-center gap-2">
                <span className="text-amber-300/90">{row.value}</span>
                <span className="rounded bg-emerald-400/10 px-1.5 text-[9px] uppercase tracking-wider text-emerald-400">rules</span>
              </span>
            </div>
          ))}
          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded border px-2.5 py-1.5 transition-all duration-500",
              !unknownShown && "border-transparent opacity-20",
              unknownShown && !llmFilled && "border-amber-300/50 bg-amber-300/5",
              llmFilled && "border-violet-300/50 bg-violet-300/5 shadow-[0_0_20px_-8px_rgba(196,181,253,0.6)]",
            )}
          >
            <span className="text-sky-300">start_command</span>
            <span className="flex items-center gap-2">
              <span className={llmFilled ? "text-amber-300/90" : "text-amber-300"}>{llmFilled ? "None" : "UNKNOWN"}</span>
              <span
                className={cn(
                  "rounded px-1.5 text-[9px] uppercase tracking-wider",
                  llmFilled ? "bg-violet-300/10 text-violet-300" : "bg-amber-300/10 text-amber-300",
                )}
              >
                {llmFilled ? "llm ✓ checked" : "ask llm"}
              </span>
            </span>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          {llmFilled
            ? "A static Vite build is served by Caddy, so the model correctly says there is no start command, and the validator accepts it."
            : unknownShown
              ? "The rules can’t tell how this app starts, so only this one field goes to the model."
              : "Every field the rules can decide is decided by rules."}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. LLM reply validator                                              */
/* ------------------------------------------------------------------ */

const replies = [
  {
    id: "good",
    label: "Good reply",
    json: `{ "start_command": "node server.js" }`,
    checks: [
      { text: "Answers every field it was asked", ok: true },
      { text: "Not a dev command", ok: true },
      { text: "server.js exists in the upload", ok: true },
    ],
    verdict: "Accepted: merged into the plan",
  },
  {
    id: "dev",
    label: "Dev server",
    json: `{ "start_command": "npm run dev" }`,
    checks: [
      { text: "Answers every field it was asked", ok: true },
      { text: "Not a dev command", ok: false },
    ],
    verdict: "ValueError: LLM gave a dev command: npm run dev",
  },
  {
    id: "ghost",
    label: "Made-up file",
    json: `{ "start_command": "node index.js" }`,
    checks: [
      { text: "Answers every field it was asked", ok: true },
      { text: "Not a dev command", ok: true },
      { text: "index.js exists in the upload", ok: false },
    ],
    verdict: "ValueError: LLM named a file that doesn't exist",
  },
  {
    id: "override",
    label: "Overreach",
    json: `{ "framework": "next",\n  "start_command": "node server.js" }`,
    checks: [
      { text: "“framework” was not asked: dropped", ok: true },
      { text: "Not a dev command", ok: true },
      { text: "server.js exists in the upload", ok: true },
    ],
    verdict: "Accepted, but the rules’ framework is kept",
  },
];

const promptText = `Already decided (do not change):
  framework: node-server
  package_manager: npm
  install_command: npm ci

Fill in ONLY these fields:
  start_command

Reply with JSON only.`;

function ReplyValidator() {
  const [pick, setPick] = useState(0);
  const reply = replies[pick];
  const accepted = reply.checks.every((c) => c.ok);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
      <div className="rounded-lg border border-border bg-background p-4">
        <Label className="mb-3">Prompt</Label>
        <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-foreground/85">
          {promptText.split("\n").map((l, i) => (
            <span key={i} className={cn("block", /^(Already|Fill|Reply)/.test(l) && "text-accent")}>
              {l || " "}
            </span>
          ))}
        </pre>
      </div>

      <div className="flex items-center justify-center">
        <FlowArrow className="hidden lg:flex" />
        <FlowArrow vertical className="lg:hidden" />
      </div>

      <div className="rounded-lg border border-border bg-background p-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
          <Label>Model reply</Label>
        </div>
        <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Pick a model reply">
          {replies.map((r, i) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={i === pick}
              onClick={() => setPick(i)}
              className={cn(
                "rounded-md border px-2.5 py-1 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                i === pick ? "border-accent/50 bg-accent/10 text-foreground" : "border-border text-muted hover:border-border-hover",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.pre
            key={reply.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded border border-violet-300/20 bg-violet-300/5 p-3 font-mono text-[12px] text-violet-200 whitespace-pre-wrap"
          >
            {reply.json}
          </motion.pre>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center">
        <FlowArrow className="hidden lg:flex" active={accepted} />
        <FlowArrow vertical className="lg:hidden" active={accepted} />
      </div>

      <div className="rounded-lg border border-border bg-background p-4">
        <div className="mb-3 flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <Label>check_llm_answers()</Label>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={reply.id} initial="hidden" animate="show" exit={{ opacity: 0 }}>
            <ul className="space-y-2" role="list">
              {reply.checks.map((c, i) => (
                <motion.li
                  key={c.text}
                  variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
                  transition={{ delay: 0.15 + i * 0.25 }}
                  className="flex items-start gap-2 text-xs"
                >
                  {c.ok ? (
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-label="passed" />
                  ) : (
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-label="failed" />
                  )}
                  <span className={c.ok ? "text-foreground/85" : "text-accent"}>{c.text}</span>
                </motion.li>
              ))}
            </ul>
            <motion.p
              variants={{ hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1 } }}
              transition={{ delay: 0.2 + reply.checks.length * 0.25 }}
              className={cn(
                "mt-4 rounded border px-3 py-2 font-mono text-[11px] leading-snug",
                accepted ? "border-emerald-400/30 bg-emerald-400/5 text-emerald-400" : "border-accent/40 bg-accent/10 text-accent",
              )}
            >
              {reply.verdict}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Fix loop ring                                                    */
/* ------------------------------------------------------------------ */

const ringNodes = [
  { label: "Build image", icon: Hammer },
  { label: "Trim & scrub log", icon: ScrollText },
  { label: "Ask for a fix", icon: Bot },
  { label: "check_fix()", icon: ShieldCheck },
  { label: "Apply", icon: Wrench },
];

function FixRing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 12), 900);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  // ticks 0-4: attempt 1 goes round the loop; 5-9: attempt 2; 10-11: attempt 3 builds and succeeds
  const attempt = reduce ? 3 : tick < 5 ? 1 : tick < 10 ? 2 : 3;
  const node = reduce ? 0 : tick < 10 ? tick % 5 : 0;
  const success = !reduce && tick >= 10;

  const R = 118;
  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative h-[300px] w-[300px]">
        <svg viewBox="0 0 300 300" className="absolute inset-0" aria-hidden="true">
          <circle cx="150" cy="150" r={R} fill="none" stroke="var(--color-border-hover, #3f3f46)" strokeDasharray="4 6" />
          {!reduce && (
            <circle
              cx="150"
              cy="150"
              r={R}
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${(2 * Math.PI * R) / 5} ${2 * Math.PI * R}`}
              transform={`rotate(${-90 + node * 72} 150 150)`}
              style={{ transition: "transform 0.8s ease-in-out" }}
              opacity={success ? 0 : 0.9}
            />
          )}
        </svg>
        {ringNodes.map((n, i) => {
          const angle = (-90 + i * 72) * (Math.PI / 180);
          const x = 150 + R * Math.cos(angle);
          const y = 150 + R * Math.sin(angle);
          const on = i === node && !success;
          const Icon = n.icon;
          return (
            <div
              key={n.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: x, top: y }}
            >
              <div
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border px-2.5 py-2 text-center transition-all duration-500",
                  on ? "border-accent/60 bg-accent/15 shadow-[0_0_24px_-6px_rgba(239,68,68,0.6)]" : "border-border bg-panel",
                  success && i === 0 && "border-emerald-400/60 bg-emerald-400/10",
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", on ? "text-accent" : success && i === 0 ? "text-emerald-400" : "text-muted")} aria-hidden="true" />
                <span className="whitespace-nowrap text-[10px] font-medium text-foreground/90">{n.label}</span>
              </div>
            </div>
          );
        })}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">attempt</p>
          <p className="font-mono text-4xl font-bold text-foreground">
            {attempt}
            <span className="text-muted text-xl">/3</span>
          </p>
          <p className={cn("mt-1 font-mono text-[11px] transition-colors", success ? "text-emerald-400" : "text-accent")}>
            {success ? "build ok → verify" : node === 0 ? "build failed" : "repairing…"}
          </p>
        </div>
      </div>
      <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg border border-emerald-400/25 bg-emerald-400/5 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-1">kind = plan</p>
          <p className="text-muted leading-snug">Wrong command, port or folder. Applied and retried automatically.</p>
        </div>
        <div className="rounded-lg border border-amber-300/25 bg-amber-300/5 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300 mb-1">kind = code</p>
          <p className="text-muted leading-snug">An edit to the user&apos;s files. Paused until a human approves.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Hostile ZIP gallery                                              */
/* ------------------------------------------------------------------ */

const zips: { name: string; inside: string; result: string; tone: "reject" | "pass" | "map" }[] = [
  { name: "escape.zip", inside: "../../evil.txt", result: "Unsafe path", tone: "reject" },
  { name: "too-big.zip", inside: "one 201 MB file", result: "Too big", tone: "reject" },
  { name: "too-many.zip", inside: "2,001 tiny files", result: "Too many files", tone: "reject" },
  { name: "no-apps.zip", inside: "a readme and a photo", result: "No apps", tone: "reject" },
  { name: "broken-json.zip", inside: "package.json that won't parse", result: "No crash", tone: "map" },
  { name: "binary.zip", inside: "binary bytes in package.json", result: "No crash", tone: "map" },
  { name: "junk.zip", inside: ".git, .venv, __pycache__, dist", result: "Junk skipped", tone: "map" },
  { name: "monorepo.zip", inside: "apps/frontend, apps/backend, packages/shared", result: "Apps vs libs", tone: "map" },
  { name: "two-libs.zip", inside: "apps/web, apps/admin, packages/ui, utils", result: "2 apps · 2 libs", tone: "map" },
  { name: "two-sites.zip", inside: "shop/ and admin/", result: "2 apps", tone: "map" },
  { name: "evidence.zip", inside: "Vite web + Python API + a .env", result: ".env left out", tone: "map" },
  { name: "good.zip", inside: "index.html + style.css", result: "Static site", tone: "map" },
  { name: "hello.zip", inside: "a real Vite starter", result: "Image built", tone: "pass" },
  { name: "my-repo.zip", inside: "Vibe Deploy's own repo", result: "Real repo", tone: "map" },
];

function ZipGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const show = inView || reduce;

  return (
    <div ref={ref} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
      {zips.map((z, i) => (
        <div key={z.name} className="relative overflow-hidden rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-1.5">
            <Boxes className="h-3 w-3 text-muted" aria-hidden="true" />
            <p className="truncate font-mono text-[11px] text-foreground">{z.name}</p>
          </div>
          <p className="mt-1.5 min-h-[2.5em] text-[11px] leading-snug text-muted">{z.inside}</p>
          <motion.p
            initial={{ opacity: 0, scale: 1.6, rotate: -8 }}
            animate={show ? { opacity: 1, scale: 1, rotate: -2 } : {}}
            transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.15 + i * 0.09 }}
            className={cn(
              "mt-2 inline-block whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider",
              z.tone === "reject" && "border-accent/50 text-accent",
              z.tone === "map" && "border-sky-300/40 text-sky-300",
              z.tone === "pass" && "border-emerald-400/40 text-emerald-400",
            )}
          >
            {z.result}
          </motion.p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function VibeAgentCaseStudy() {
  return (
    <PageShell>
      <Hero
        name="Vibe Agent"
        tagline="The open-source engine that turns a ZIP into a running container"
        description="Vibe Agent is the Python build worker behind Vibe Deploy. It reads an uploaded project, writes a typed build plan, renders a Dockerfile, builds and verifies the image, and repairs failed builds. Rules make the decisions. An LLM only fills the gaps, and every answer it gives is checked."
        meta={[
          { label: "Role", value: "Co-founder & lead engineer" },
          { label: "Stack", value: "Python 3.13 · Pydantic · Gemini · Docker" },
          { label: "Status", value: "Open source, in production" },
          { label: "Powers", value: "vibedeploy.org" },
        ]}
        links={{ github: GITHUB, live: LIVE }}
        visual={<Terminal title="example run · my-app.zip" lines={heroLog} />}
      />

      <Snapshot
        items={[
          { number: "5", title: "Typed stages", description: "Inspect → plan → fill gaps → render → build, each passing Pydantic data to the next." },
          { number: "0", title: "Guessing", description: "Rules decide first. The model only answers fields marked UNKNOWN." },
          { number: "3", title: "Repair attempts", description: "A bounded fix loop with a 10-minute build timeout per attempt." },
          { number: "14", title: "Hostile ZIPs", description: "Test archives built to break it: zip-slip, 200 MB+, 2,001 files, broken JSON." },
          { number: "25", title: "Runnable checks", description: "Scripts that exercise real Docker builds, not just mocks." },
        ]}
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader title="The Problem" />
            <Prose>
              <p>
                AI tools made building apps easy, but the projects they produce are messy: monorepos, missing lockfiles,
                dev servers left in start scripts, frontends that need build-time variables, and the odd <code className="text-foreground">.env</code> full of secrets.
              </p>
              <p>A deployment engine has to turn all of that into a working container reliably, without guessing and without leaking anything.</p>
            </Prose>
          </Card>
          <Card>
            <CardHeader title="The Approach" />
            <Prose>
              <p>
                Small stages with typed contracts. Each decision lands in a Pydantic model, so it can be inspected, tested and
                logged. The AI step can be switched off and the pipeline still works.
              </p>
              <p>
                Where the model <em>is</em> used, it is treated like untrusted input: it is told what is already decided, asked
                only for what is missing, and its answer is validated against the real files.
              </p>
            </Prose>
          </Card>
        </div>
      </Section>

      <Section>
        <CardHeader title="Walk the pipeline" subtitle="Real code from the repository, trimmed of comments and logging" />
        <Card className="bg-panel/80">
          <PipelineExplorer />
        </Card>
      </Section>

      <Section>
        <CardHeader title="Rules first, model second" subtitle="How a manifest becomes a BuildPlan, and where the AI comes in" />
        <Card className="bg-panel/80">
          <PlanMorph />
        </Card>
      </Section>

      <Section>
        <CardHeader title="Treating the model like user input" subtitle="Pick a reply and watch the validator decide" />
        <Card className="bg-panel/80">
          <ReplyValidator />
        </Card>
      </Section>

      <Section>
        <CardHeader title="The self-healing build" subtitle="Bounded retries, with a human in the loop for code" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)] items-start">
          <Card className="bg-panel/80">
            <FixRing />
          </Card>
          <CodeWindow
            notesBelow
            filename="src/vibe_agent/fixer/check.py"
            language="python"
            code={vaCheckFix}
            highlight={["MAX_EDITS = 5", "if edit.file not in files", "is_secret(edit.file)", "edit.file not in file_contents", "if count != 1", "PLAN_FIELDS"]}
            notes={[
              { match: "MAX_EDITS = 5", text: "Small fixes only." },
              { match: "LOCKFILES = [", text: "Lockfiles belong to package managers, not the model." },
              { match: "if edit.file not in files", text: "No inventing files." },
              { match: "is_secret(edit.file)", text: ".env and keys are untouchable." },
              { match: "if count != 1", text: "The text to replace must match exactly once: no ambiguous edits." },
              { match: "PLAN_FIELDS", text: "Only whitelisted plan fields can change." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <CardHeader title="Built to be attacked" subtitle="The 14 archives in test-zips/, and what each one gets" />
        <ZipGallery />
        <div className="mt-4 flex flex-wrap gap-4 text-[11px] text-muted">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-accent" />rejected up front</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-sky-300" />mapped correctly</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-emerald-400" />built into a Docker image</span>
        </div>
      </Section>

      <Section>
        <CardHeader title="The contract every stage agrees on" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
          <CodeWindow
            filename="src/vibe_agent/generator/build_plan.py"
            language="python"
            code={vaBuildPlan}
            highlight={["Literal[\"next\"", "port: int = Field", "confidence"]}
          />
          <Card>
            <Label className="mb-3">Why typed plans matter</Label>
            <ul className="space-y-3 text-sm text-muted" role="list">
              {[
                "A model can’t invent a framework: Literal types reject anything off the list.",
                "Ports outside 1–65535 fail before Docker is ever called.",
                "Confidence travels with the plan, so the UI can say when AI helped.",
                "Every stage can be tested on its own, with plain data in and out.",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <StackLayers
        layers={[
          { label: "Language", items: ["Python 3.13", "uv", "Pydantic"] },
          { label: "AI", items: ["Gemini API", "temperature 0", "JSON mode"] },
          { label: "Containers", items: ["Docker", "Multi-stage builds", "Caddy"] },
          { label: "Runs on", items: ["Vibe Deploy", "Oracle Cloud", "Open source"] },
        ]}
      />

      <Section>
        <Card>
          <CardHeader title="Outcome" />
          <Prose>
            <p>
              Vibe Agent runs in production as the build worker behind vibedeploy.org, and it is open source for anyone to read,
              run or contribute to. The same pipeline that deploys a two-file static site also handles monorepos, Python APIs and
              Laravel apps, and it fails safely, with a clear reason, when it can&apos;t.
            </p>
          </Prose>
        </Card>
      </Section>

      <Closing
        name="Vibe Agent"
        headline="Read the code, or watch it deploy something."
        github={GITHUB}
        githubLabel="View Source on GitHub"
        live={LIVE}
        liveLabel="Try it on Vibe Deploy"
      />
    </PageShell>
  );
}
