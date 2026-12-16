"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Cloud,
  Container,
  Globe,
  Loader2,
  Moon,
  Play,
  RotateCcw,
  Server,
  Sun,
  Upload,
  Workflow,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import {
  BrowserFrame,
  Closing,
  FlowDiagram,
  Hero,
  Label,
  PageShell,
  PhoneFrame,
  Prose,
  ScrollShot,
  Section,
  Snapshot,
  StackLayers,
  type Shot,
} from "@/components/case-study/kit";
import { cn } from "@/lib/utils";

const LIVE = "https://vibedeploy.org";
const GITHUB = "https://github.com/Kene-Okeke/vibe-agent";

const img = {
  dark: { src: "/projects/vibe-deploy/dark.jpg", alt: "Vibe Deploy home page in dark mode: “Built it with AI? Get it live.” with the Upload a ZIP card", width: 1600, height: 955 },
  light: { src: "/projects/vibe-deploy/light.jpg", alt: "Vibe Deploy home page in light mode with the Upload a ZIP card", width: 1600, height: 955 },
  signIn: { src: "/projects/vibe-deploy/sign-in.jpg", alt: "Vibe Deploy sign-in page: “Your code. Live in seconds.” next to the sign-in form", width: 1600, height: 955 },
  mobileDark: { src: "/projects/vibe-deploy/mobile-dark.jpg", alt: "Vibe Deploy home page on a phone in dark mode", width: 600, height: 1298 },
  mobileLight: { src: "/projects/vibe-deploy/mobile-light.jpg", alt: "Vibe Deploy home page on a phone in light mode", width: 600, height: 1298 },
  guides: { src: "/projects/vibe-deploy/guides.jpg", alt: "The Vibe Deploy guides index", width: 1400, height: 1614 },
  guideLovable: { src: "/projects/vibe-deploy/guide-lovable.jpg", alt: "A step-by-step guide for deploying a Lovable app", width: 1400, height: 3111 },
  factSheet: { src: "/projects/vibe-deploy/about.jpg", alt: "The About Vibe Deploy fact sheet", width: 1400, height: 3152 },
} satisfies Record<string, Shot>;

/* ------------------------------------------------------------------ */
/* Hero: light / dark switch                                           */
/* ------------------------------------------------------------------ */

function ThemeShot() {
  const [dark, setDark] = useState(true);
  return (
    <div className="w-full">
      <BrowserFrame url="vibedeploy.org">
        <div className="relative">
          <Image src={img.light.src} alt={img.light.alt} width={img.light.width} height={img.light.height} sizes="(max-width: 1024px) 100vw, 560px" preload className="block h-auto w-full" />
          <Image
            src={img.dark.src}
            alt={img.dark.alt}
            width={img.dark.width}
            height={img.dark.height}
            sizes="(max-width: 1024px) 100vw, 560px"
            preload
            className={cn("absolute inset-0 block h-auto w-full transition-[clip-path] duration-700 ease-in-out")}
            style={{ clipPath: dark ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
          />
        </div>
      </BrowserFrame>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[11px] text-muted">The real home page. Try the switch.</p>
        <div className="flex rounded-full border border-border bg-panel p-0.5" role="group" aria-label="Screenshot theme">
          {[
            { on: false, icon: Sun, label: "Light" },
            { on: true, icon: Moon, label: "Dark" },
          ].map(({ on, icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              aria-pressed={dark === on}
              onClick={() => setDark(on)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                dark === on ? "bg-accent/15 text-foreground" : "text-muted hover:text-foreground",
              )}
            >
              <Icon className="h-3 w-3" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Deploy simulator                                                    */
/* ------------------------------------------------------------------ */

const STAGES = ["Upload", "Inspect", "Plan", "Build", "Verify", "Live"] as const;

type LogLine = { stage: number; text: string; tone?: "ok" | "err" | "ai" };

const goodRun: LogLine[] = [
  { stage: 0, text: "my-portfolio.zip received · snapshot stored" },
  { stage: 1, text: "found 1 app → frontend/ (React + Vite, npm)" },
  { stage: 2, text: "build plan ready · confidence high" },
  { stage: 3, text: "npm ci → npm run build → caddy image" },
  { stage: 3, text: "image built", tone: "ok" },
  { stage: 4, text: "health check: GET / → 200 OK", tone: "ok" },
  { stage: 5, text: "traffic switched to v2 · v1 retired", tone: "ok" },
];

const badRun: LogLine[] = [
  { stage: 0, text: "my-portfolio.zip received · snapshot stored" },
  { stage: 1, text: "found 1 app → api/ (Node.js + Express)" },
  { stage: 2, text: "build plan ready · confidence high" },
  { stage: 3, text: "image built", tone: "ok" },
  { stage: 4, text: "health check: app exited on start", tone: "err" },
  { stage: 4, text: "v2 discarded · v1 still serving", tone: "ai" },
];

function DeploySimulator() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"idle" | "good" | "bad">("idle");
  const [shown, setShown] = useState(0);
  const run = mode === "bad" ? badRun : goodRun;
  const finished = mode !== "idle" && shown >= run.length;
  const stage = mode === "idle" ? -1 : run[Math.min(shown, run.length) - 1]?.stage ?? 0;
  const timer = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: "-120px" });
  const autoStarted = useRef(false);

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
  }, []);

  function start(next: "good" | "bad") {
    if (timer.current) window.clearInterval(timer.current);
    const lines = next === "bad" ? badRun : goodRun;
    setMode(next);
    if (reduce) {
      setShown(lines.length);
      return;
    }
    setShown(1);
    timer.current = window.setInterval(() => {
      setShown((s) => {
        if (s >= lines.length) {
          if (timer.current) window.clearInterval(timer.current);
          return s;
        }
        return s + 1;
      });
    }, 750);
  }

  // Run the working deploy once on its own the first time it scrolls into view
  useEffect(() => {
    if (!seen || autoStarted.current) return;
    autoStarted.current = true;
    const t = window.setTimeout(() => start("good"), 500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  const failed = mode === "bad" && finished;
  const live = mode === "good" && finished;

  return (
    <div ref={box} className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div>
        {/* stage rail */}
        <ol className="grid grid-cols-6 gap-1.5" aria-label="Deploy stages">
          {STAGES.map((s, i) => {
            const done = mode !== "idle" && (i < stage || (i === stage && finished && !failed));
            const current = mode !== "idle" && i === stage && !finished;
            const broke = failed && i === stage;
            return (
              <li key={s} className="flex flex-col gap-1.5">
                <div
                  className={cn(
                    "h-1.5 rounded-full transition-colors duration-500",
                    broke ? "bg-accent" : done ? "bg-emerald-400" : current ? "bg-accent/60 animate-pulse" : "bg-border",
                  )}
                />
                <span className={cn("text-[10px] font-mono uppercase tracking-wider", broke ? "text-accent" : done || current ? "text-foreground" : "text-muted")}>
                  {s}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 min-h-[230px] rounded-lg border border-border bg-[#0b0b0c] p-4 font-mono text-[12px] leading-[1.9]" role="log" aria-live="polite">
          {mode === "idle" ? (
            <p className="text-muted">Pick a deploy to run. Both use the same stages the real platform shows.</p>
          ) : (
            run.slice(0, shown).map((l, i) => (
              <motion.div key={`${mode}-${i}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
                <span className="w-14 shrink-0 text-sky-400">{STAGES[l.stage].toLowerCase()}</span>
                <span className={cn("text-foreground/80", l.tone === "ok" && "text-emerald-400", l.tone === "err" && "text-accent", l.tone === "ai" && "text-amber-300")}>
                  {l.text}
                </span>
              </motion.div>
            ))
          )}
          {mode !== "idle" && !finished && <Loader2 className="mt-1 h-3.5 w-3.5 animate-spin text-muted" aria-hidden="true" />}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => start("good")}
            className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs text-accent hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mode === "good" ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />} Deploy a working version
          </button>
          <button
            type="button"
            onClick={() => start("bad")}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-panel px-3 py-1.5 text-xs text-foreground hover:bg-panel-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-300" /> Deploy a broken version
          </button>
        </div>
      </div>

      {/* What visitors see */}
      <div>
        <Label className="mb-3">What visitors see meanwhile</Label>
        <div className="rounded-lg border border-border bg-background p-4">
          <div className="flex items-center gap-2 rounded bg-panel px-3 py-1.5 font-mono text-[11px] text-muted">
            <Globe className="h-3 w-3" aria-hidden="true" /> my-portfolio.vibedeploy.org
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {["v1", "v2"].map((v) => {
              const isNew = v === "v2";
              const serving = isNew ? live : !live;
              const state = !isNew
                ? live
                  ? "retired"
                  : "serving"
                : mode === "idle"
                  ? "—"
                  : failed
                    ? "discarded"
                    : live
                      ? "serving"
                      : "building";
              return (
                <div
                  key={v}
                  className={cn(
                    "rounded-lg border p-3 transition-all duration-500",
                    serving ? "border-emerald-400/50 bg-emerald-400/5" : state === "discarded" ? "border-accent/40 bg-accent/5 opacity-70" : "border-border opacity-60",
                  )}
                >
                  <p className="font-mono text-lg text-foreground">{v}</p>
                  <p className={cn("mt-1 font-mono text-[10px] uppercase tracking-wider", serving ? "text-emerald-400" : state === "discarded" ? "text-accent" : "text-muted")}>
                    {state}
                  </p>
                  {serving && (
                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> receiving traffic
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Traffic only moves once the new version passes its health check. A failed release never takes the site down.
          </p>
        </div>

        <AnimatePresence>
          {failed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 rounded-lg border border-amber-300/30 bg-amber-300/5 p-4"
            >
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden="true" /> Your app needs 1 setting to start
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                It reads <span className="font-mono text-amber-300">DATABASE_URL</span>, but no value was provided. Add it and
                deploy again. Your current version is still live.
              </p>
              <span className="mt-3 inline-block rounded-md border border-border bg-panel px-3 py-1.5 text-[11px] text-foreground">Add missing variables</span>
              <p className="mt-3 text-[10px] text-muted/70">Illustration of how failures are explained; wording simplified.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plans                                                               */
/* ------------------------------------------------------------------ */

const plans: [string, string, string][] = [
  ["Price", "$0", "$15 / month"],
  ["Apps", "1", "2"],
  ["Memory / CPU", "256 MB · 0.25 CPU", "512 MB · 0.5 CPU"],
  ["Database", "—", "1 (up to 1 GB)"],
  ["Storage", "1 GB", "5 GB"],
  ["Traffic", "10 GB", "100 GB"],
  ["Custom domain", "—", "✓"],
  ["AI fix credits", "5", "50"],
  ["Deploys per day", "10", "50"],
];

/* ------------------------------------------------------------------ */

export function VibeDeployCaseStudy() {
  return (
    <PageShell>
      <Hero
        name="Vibe Deploy"
        tagline="Built it with AI? Get it live."
        description="A deployment platform I founded for people who build apps with Cursor, Lovable, Bolt, Claude or ChatGPT. Upload a ZIP and Vibe Deploy finds every app inside, builds each one in its own container, checks it answers, and gives it a live address at name.vibedeploy.org. No git, no Dockerfile, no server."
        meta={[
          { label: "Role", value: "Founder · full-stack & infrastructure" },
          { label: "Stack", value: "Python · Docker · Caddy · Gemini" },
          { label: "Status", value: "Beta · launched 4 Dec 2026" },
          { label: "Business", value: "Free & $15/mo Pro plans" },
        ]}
        links={{ live: LIVE, github: GITHUB }}
        visual={<ThemeShot />}
      />

      <Snapshot
        items={[
          { number: "1", title: "Upload", description: "One ZIP: a frontend, a backend, or both together." },
          { number: "6", title: "Visible stages", description: "Upload, inspect, plan, build, verify, live, with every log line streamed." },
          { number: "7", title: "Stacks", description: "React + Vite, Next.js, Node/Express, FastAPI, Flask, Laravel and static sites." },
          { number: "0", title: "Downtime", description: "The previous version keeps serving until the new one is healthy." },
          { number: "2", title: "Plans", description: "Free and Pro, with limits enforced by the infrastructure itself." },
        ]}
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader title="The Problem" />
            <Prose>
              <p>
                AI tools made building apps easy. Shipping them is still hard. Hosting platforms assume you already understand git,
                Dockerfiles, build commands, ports, environment variables and servers.
              </p>
              <p>Most people building with Cursor, Lovable or ChatGPT hit a wall at exactly that last step.</p>
            </Prose>
          </Card>
          <Card>
            <CardHeader title="The Solution" />
            <Prose>
              <p>
                Turn the whole deployment into a single upload. Every deploy goes through the same stages, and the user watches
                each one happen. Deterministic rules work out the framework, commands, port and runtime; an AI model fills only
                the gaps the rules can&apos;t.
              </p>
              <p>When something breaks, the user gets a sentence they can act on, not a stack trace.</p>
            </Prose>
          </Card>
        </div>
      </Section>

      <Section>
        <CardHeader title="Run a deploy" subtitle="A working release, then a broken one. Watch what happens to the live site." />
        <Card className="bg-panel/80">
          <DeploySimulator />
        </Card>
      </Section>

      <Section>
        <CardHeader title="Designed for people who don't deploy" subtitle="Real screens from vibedeploy.org" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_auto] items-center">
          <div>
            <BrowserFrame shot={img.signIn} url="vibedeploy.org/sign-in" sizes="(max-width: 1024px) 100vw, 720px" />
            <p className="mt-3 text-xs text-muted leading-relaxed">
              The sign-in page sells the promise in one glance: a deploy log ending in a live URL, next to a plain form.
            </p>
          </div>
          <div className="flex justify-center gap-4 sm:gap-6">
            <PhoneFrame shot={img.mobileLight} label="Light" />
            <PhoneFrame shot={img.mobileDark} label="Dark" className="mt-10" />
          </div>
        </div>
      </Section>

      <Section>
        <CardHeader title="Teaching, not just hosting" subtitle="Guides for each AI tool and a public fact sheet. Hover to pause." />
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <ScrollShot shot={img.guides} url="vibedeploy.org/guides" viewport={380} duration={14} />
            <p className="mt-3 text-xs text-muted">A guide for every tool people build with.</p>
          </div>
          <div>
            <ScrollShot shot={img.guideLovable} url="vibedeploy.org/guides/lovable" viewport={380} duration={24} />
            <p className="mt-3 text-xs text-muted">Step-by-step: from a Lovable project to a live URL.</p>
          </div>
          <div>
            <ScrollShot shot={img.factSheet} url="vibedeploy.org/about" viewport={380} duration={24} />
            <p className="mt-3 text-xs text-muted">The fact sheet: what it runs, where, and on what terms.</p>
          </div>
        </div>
      </Section>

      <Section>
        <CardHeader title="Under the hood" subtitle="From upload to a subdomain" />
        <Card className="bg-panel/80">
          <FlowDiagram
            interval={1500}
            steps={[
              { label: "Upload", sub: "ZIP + project name", icon: Upload },
              { label: "API", sub: "Accounts, plans, quotas", icon: Server },
              { label: "Vibe Agent", sub: "Inspect, plan, build, fix", icon: Workflow },
              { label: "Docker", sub: "One container per app, with limits", icon: Container },
              { label: "Caddy", sub: "HTTPS + routing", icon: Globe },
              { label: "Live", sub: "name.vibedeploy.org", icon: Cloud },
            ]}
          />
          <div className="mt-6 grid gap-3 text-xs text-muted sm:grid-cols-3">
            <p className="rounded-md border border-border bg-background p-3">
              <span className="text-foreground">Oracle Cloud, France.</span> Per-app containers with CPU and memory caps from the user&apos;s plan.
            </p>
            <p className="rounded-md border border-border bg-background p-3">
              <span className="text-foreground">Managed databases.</span> Created, connected and migrated automatically, including PostgreSQL.
            </p>
            <p className="rounded-md border border-border bg-background p-3">
              <span className="text-foreground">Frontend + backend in one ZIP</span> are wired to a single address.
            </p>
          </div>
          <p className="mt-4 text-xs text-muted">
            The build worker is open source.{" "}
            <Link href="/projects/vibe-agent" className="text-accent underline-offset-4 hover:underline">
              Read the Vibe Agent case study →
            </Link>
          </p>
        </Card>
      </Section>

      <Section>
        <CardHeader title="Plans, enforced by the infrastructure" />
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-panel">
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.15em] text-muted" scope="col" />
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.15em] text-muted" scope="col">Free</th>
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.15em] text-accent" scope="col">Pro</th>
              </tr>
            </thead>
            <tbody>
              {plans.map(([k, free, pro]) => (
                <tr key={k} className="border-b border-border/60 last:border-0 bg-background">
                  <th scope="row" className="px-4 py-2.5 text-left text-xs font-normal text-muted">{k}</th>
                  <td className="px-4 py-2.5 font-mono text-xs text-foreground/85">{free}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-foreground">{pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Idle backend apps on the free tier sleep after 30 minutes and wake on the next visit, which keeps the free plan sustainable.</p>
      </Section>

      <Section>
        <CardHeader title="Engineering decisions" />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { t: "Rules first, model second", d: "Deterministic detection handles common cases. The LLM can only fill fields the rules couldn’t decide, and its answers are validated." },
            { t: "Zero-downtime releases", d: "A new version only receives traffic after it passes a health check. Broken builds are thrown away; the live site never notices." },
            { t: "Secrets stay secret", d: ".env files and keys never enter images, and logs are scrubbed before any model sees them." },
            { t: "AI fixes with consent", d: "Build-setting fixes retry automatically. Anything that would change the user’s code is proposed and waits for approval." },
          ].map((x, i) => (
            <Card key={x.t} className="hover:border-border-hover transition-colors">
              <p className="font-mono text-sm text-accent/80 mb-2">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-sm font-semibold text-foreground mb-2">{x.t}</h3>
              <p className="text-sm text-muted leading-relaxed">{x.d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <StackLayers
        layers={[
          { label: "Build worker", items: ["Python 3.13", "Pydantic", "uv"] },
          { label: "AI", items: ["Gemini API", "Guarded fallback"] },
          { label: "Runtime", items: ["Docker", "Caddy", "PostgreSQL"] },
          { label: "Hosting", items: ["Oracle Cloud", "France region"] },
        ]}
      />

      <Section>
        <Card>
          <CardHeader title="Outcome" />
          <div className="flex items-start gap-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <Prose>
              <p>
                Launched as a public beta on 4 December 2026. People can go from an AI-built project on their laptop to a live
                URL with a single upload, and the platform runs as a real business with Free and Pro plans.
              </p>
            </Prose>
          </div>
        </Card>
      </Section>

      <Closing name="Vibe Deploy" headline="Upload a ZIP. Get a live URL." live={LIVE} liveLabel="Visit vibedeploy.org" github={GITHUB} githubLabel="Build worker on GitHub" />
    </PageShell>
  );
}
