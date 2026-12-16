"use client";

import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Flame, KeyRound, ListChecks, Lock, LockOpen, RotateCcw, Timer } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import {
  Closing,
  CodeWindow,
  FlowArrow,
  FlowDiagram,
  Hero,
  Label,
  PageShell,
  PhoneFrame,
  Prose,
  Section,
  Snapshot,
  StackLayers,
  type Shot,
} from "@/components/case-study/kit";
import { rcQueue, rcSm2, rcStreak } from "@/data/case-code";
import { cn } from "@/lib/utils";

const LIVE = "https://recall-1qvg.vercel.app/";
const GITHUB = "https://github.com/Kene-Okeke/recall";

const phone = (name: string, alt: string): Shot => ({ src: `/projects/recall/${name}.jpg`, alt, width: 600, height: 1298 });
const shots = {
  entry: phone("mobile-entry", "Recall start screen: a retro boot sequence and the RECALL logo with Get Started"),
  create: phone("mobile-create", "Recall create-account screen"),
  login: phone("mobile-login", "Recall sign-in screen"),
  schedule: phone("mobile-schedule", "Choosing study days: Monday, Wednesday and Friday selected"),
  firstTopic: phone("mobile-first-topic", "Adding the first topic to remember"),
};

/* Recall's own palette, from the app's ScoreSlider */
const RUST = "#B2412E";
const AMBER = "#E8A33D";
const CREAM = "#F3EAD3";

/* ------------------------------------------------------------------ */
/* SM-2, ported 1:1 from SpacedRepetitionService.php                   */
/* ------------------------------------------------------------------ */

type CardState = { ef: number; reps: number; interval: number };
type Review = { score: number; quality: number; next: CardState; day: number };

function toQuality(score: number) {
  if (score < 20) return 0;
  if (score < 40) return 1;
  if (score < 60) return 2;
  if (score < 75) return 3;
  if (score < 90) return 4;
  return 5;
}

function sm2(card: CardState, score: number): { quality: number; next: CardState } {
  const quality = toQuality(score);
  const ef = Math.max(1.3, card.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  const reps = quality < 3 ? 0 : card.reps + 1;
  let interval: number;
  if (quality < 3) interval = 1;
  else if (reps === 1) interval = 1;
  else if (reps === 2) interval = 6;
  else interval = Math.round(card.interval * ef);
  return { quality, next: { ef, reps, interval } };
}

const START: CardState = { ef: 2.5, reps: 0, interval: 0 };
const QUALITY_LINES = ["$score < 20) return 0", "$score < 40) return 1", "$score < 60) return 2", "$score < 75) return 3", "$score < 90) return 4", "return 5;"];

function scoreColor(score: number) {
  return score <= 30 ? RUST : score <= 70 ? AMBER : CREAM;
}

function Sm2Simulator() {
  const [score, setScore] = useState(80);
  const [history, setHistory] = useState<Review[]>([]);
  const card = history.length ? history[history.length - 1].next : START;
  const preview = sm2(card, score);
  const last = history[history.length - 1];
  const day = last ? last.day + last.next.interval : 0;

  const intervalLine =
    preview.quality < 3 ? "if ($quality < 3) return 1;" : preview.next.reps === 1 ? "=== 1) return 1" : preview.next.reps === 2 ? "=== 2) return 6" : "round($topic->interval";

  function review() {
    const r = sm2(card, score);
    setHistory((h) => [...h.slice(-7), { score, quality: r.quality, next: r.next, day }]);
  }

  const maxInterval = Math.max(6, ...history.map((h) => h.next.interval));

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="xl:sticky xl:top-6 xl:self-start">
        <div className="rounded-xl border p-5" style={{ background: "#2a221b", borderColor: "#4a3a2c" }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: AMBER }}>
            &gt; review · two sum · day {day}
          </p>
          <p className="mt-2 text-sm" style={{ color: CREAM }}>
            How well did you remember it?
          </p>
          <div className="mt-5 flex items-end justify-between">
            <span className="font-mono text-5xl font-bold tabular-nums" style={{ color: scoreColor(score) }}>
              {score}
            </span>
            <span className="font-mono text-xs" style={{ color: "#bfae92" }}>
              quality <span className="text-base font-bold" style={{ color: CREAM }}>{preview.quality}</span>/5
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            aria-label="Review score from 0 to 100"
            className="mt-3 w-full cursor-pointer"
            style={{ accentColor: scoreColor(score) }}
          />
          <div className="mt-1 flex justify-between font-mono text-[9px]" style={{ color: "#8f7f68" }}>
            <span>forgot</span>
            <span>shaky</span>
            <span>nailed it</span>
          </div>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={review}
              className="flex-1 rounded-md px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_#1a1410] transition-transform active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{ background: RUST }}
            >
              Submit review →
            </button>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                aria-label="Start over"
                className="rounded-md border px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                style={{ borderColor: "#4a3a2c", color: "#bfae92" }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* outcome of this score */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { k: "Easiness", v: preview.next.ef.toFixed(2), was: card.ef.toFixed(2) },
            { k: "Streak of passes", v: String(preview.next.reps), was: String(card.reps) },
            { k: "Next review", v: `+${preview.next.interval}d`, was: card.interval ? `+${card.interval}d` : "—" },
          ].map((m) => (
            <div key={m.k} className="rounded-lg border border-border bg-background p-3">
              <Label className="mb-1">{m.k}</Label>
              <p className="font-mono text-lg text-foreground tabular-nums">{m.v}</p>
              <p className="font-mono text-[10px] text-muted">was {m.was}</p>
            </div>
          ))}
        </div>

        {/* timeline */}
        <div className="mt-4 rounded-lg border border-border bg-background p-4">
          <div className="mb-3 flex items-center justify-between">
            <Label>Review history</Label>
            <span className="text-[10px] text-muted">bar height = days until the next review</span>
          </div>
          {history.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted">Submit a few reviews. Try three good ones in a row, then a bad one.</p>
          ) : (
            <div className="flex h-28 items-end gap-2">
              <AnimatePresence initial={false}>
                {history.map((h, i) => (
                  <motion.div
                    key={`${h.day}-${i}`}
                    layout
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    style={{ originY: 1 }}
                    className="flex flex-1 flex-col items-center gap-1"
                  >
                    <span className="font-mono text-[10px] text-foreground">{h.next.interval}d</span>
                    <div
                      className="w-full rounded-t"
                      style={{ height: `${Math.max(6, (h.next.interval / maxInterval) * 72)}px`, background: scoreColor(h.score) }}
                    />
                    <span className="font-mono text-[9px] text-muted">d{h.day}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <div>
        <CodeWindow
          filename="backend/app/Services/SpacedRepetitionService.php"
          language="php"
          code={rcSm2}
          highlight={[QUALITY_LINES[preview.quality], "max(1.3", preview.quality < 3 ? "if ($quality < 3) return 0;" : "repetition_count + 1", intervalLine]}
        />
        <p className="mt-3 text-[11px] text-muted">
          The highlighted lines follow the slider: they show which branches your score takes through the real service.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Streak week                                                         */
/* ------------------------------------------------------------------ */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STUDY = new Set([0, 2, 4]);

function StreakWeek() {
  const [done, setDone] = useState<Record<number, number>>({});
  const streak = Object.keys(done).filter((d) => STUDY.has(Number(d))).length;
  const [msg, setMsg] = useState("Tap a day to review on it.");

  function tap(i: number) {
    if (!STUDY.has(i)) {
      setDone((d) => ({ ...d, [i]: (d[i] ?? 0) + 1 }));
      setMsg(`${DAYS[i]} isn't a study day: the review counts, the streak doesn't.`);
      return;
    }
    if (done[i]) {
      setDone((d) => ({ ...d, [i]: d[i] + 1 }));
      setMsg(`Another review on ${DAYS[i]}: already counted today, streak unchanged.`);
      return;
    }
    setDone((d) => ({ ...d, [i]: 1 }));
    setMsg(`${DAYS[i]} is a study day and today's first queue review: streak +1.`);
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Flame className="h-5 w-5 text-accent" aria-hidden="true" />
        <p className="font-mono text-2xl font-bold text-foreground tabular-nums">{streak}</p>
        <p className="text-xs text-muted">day streak</p>
        {Object.keys(done).length > 0 && (
          <button
            type="button"
            onClick={() => {
              setDone({});
              setMsg("Tap a day to review on it.");
            }}
            className="ml-auto text-[11px] text-muted hover:text-foreground"
          >
            reset
          </button>
        )}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map((d, i) => (
          <button
            key={d}
            type="button"
            onClick={() => tap(i)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-md border py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              STUDY.has(i) ? "border-amber-400/40 bg-amber-400/5" : "border-dashed border-border",
              !!done[i] && STUDY.has(i) && "border-accent/60 bg-accent/10",
            )}
          >
            <span className="font-mono text-[10px] text-foreground">{d}</span>
            <span className="font-mono text-[9px] text-muted">{done[i] ? `×${done[i]}` : STUDY.has(i) ? "study" : "rest"}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-[2.5em] text-xs text-muted" aria-live="polite">
        {msg}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const routes: { method: string; path: string; auth: boolean }[] = [
  { method: "POST", path: "/login", auth: false },
  { method: "POST", path: "/create-account", auth: false },
  { method: "POST", path: "/addTopic", auth: true },
  { method: "POST", path: "/review", auth: true },
  { method: "GET", path: "/showQueue", auth: true },
  { method: "POST", path: "/saveSessionSize", auth: true },
  { method: "POST", path: "/saveSchedule", auth: true },
  { method: "GET", path: "/getStreak", auth: true },
  { method: "GET", path: "/stats/topics", auth: true },
  { method: "GET", path: "/stats/topics/{id}", auth: true },
  { method: "POST", path: "/logout", auth: true },
];

const journey = [
  { shot: shots.entry, label: "01 · Boot" },
  { shot: shots.create, label: "02 · Account" },
  { shot: shots.schedule, label: "03 · Study days" },
  { shot: shots.firstTopic, label: "04 · First card" },
];

export function RecallCaseStudy() {
  return (
    <PageShell>
      <Hero
        name="Recall"
        tagline="Remember what matters"
        description="A spaced-repetition study app. You add topics, review them, and score how well you remembered. Recall runs your score through the SM-2 algorithm and decides when you should see each topic again, only on the days you chose to study."
        meta={[
          { label: "Role", value: "Full-stack engineer" },
          { label: "Stack", value: "React · Laravel · MySQL" },
          { label: "Status", value: "Live" },
          { label: "Category", value: "Learning platform" },
        ]}
        links={{ live: LIVE, github: GITHUB }}
        visual={
          <div className="flex items-end justify-center gap-3 py-4 sm:gap-4">
            <PhoneFrame shot={shots.schedule} className="hidden sm:flex scale-90 origin-bottom opacity-80" />
            <PhoneFrame shot={shots.entry} className="z-10" />
            <PhoneFrame shot={shots.firstTopic} className="hidden sm:flex scale-90 origin-bottom opacity-80" />
          </div>
        }
      />

      <Snapshot
        items={[
          { number: "0–100", title: "Self-score", description: "Each review is scored on a slider, then mapped to SM-2 quality 0–5." },
          { number: "1.3", title: "Easiness floor", description: "Topics you keep failing come back often, but never every single day forever." },
          { number: "1 → 6 → ×EF", title: "Intervals", description: "First pass: tomorrow. Second: in 6 days. After that, the gap multiplies." },
          { number: "11", title: "API routes", description: "A Laravel REST API, all but sign-in and sign-up behind Sanctum tokens." },
        ]}
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader title="The Problem" />
            <Prose>
              <p>
                People forget what they study when they don&apos;t revisit it. Deciding <em>what</em> to review and <em>when</em> is a
                chore of its own, and it&apos;s usually the first thing a study routine drops.
              </p>
            </Prose>
          </Card>
          <Card>
            <CardHeader title="The Solution" />
            <Prose>
              <p>
                Let the app decide. Every review records a score; the backend turns it into the next review date using SM-2, and
                each study day opens with a queue of exactly what is due, capped at the session size the learner picked.
              </p>
            </Prose>
          </Card>
        </div>
      </Section>

      <Section>
        <CardHeader title="Onboarding, in four screens" subtitle="Real screens from the live app" />
        <Card className="bg-panel/80">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 py-2 lg:flex lg:items-center lg:justify-center lg:gap-2">
            {journey.map((j, i) => (
              <Fragment key={j.label}>
                <PhoneFrame shot={j.shot} label={j.label} frameClassName="w-full max-w-[180px] lg:w-[190px] lg:max-w-none" />
                {i < journey.length - 1 && <FlowArrow className="hidden lg:flex w-10 self-center h-8" />}
              </Fragment>
            ))}
          </div>
        </Card>
        <p className="mt-3 text-xs text-muted">
          The retro “Recall OS” boot screen sets the tone; then an account, the days of the week you&apos;ll study, a session size, and
          the first topic.
        </p>
      </Section>

      <Section>
        <CardHeader title="Play with the algorithm" subtitle="This is SM-2 exactly as the Laravel service implements it" />
        <Card className="bg-panel/80">
          <Sm2Simulator />
        </Card>
      </Section>

      <Section>
        <CardHeader title="What's due today?" subtitle="How the daily queue is built" />
        <Card className="bg-panel/80 mb-6">
          <FlowDiagram
            steps={[
              { label: "Study day?", sub: "Today matches a chosen weekday", icon: CalendarCheck },
              { label: "Due", sub: "next_review_date ≤ today", icon: ListChecks },
              { label: "Top up", sub: "Weak upcoming topics fill spare slots", icon: Timer },
              { label: "Session size", sub: "Caps how many you see", icon: KeyRound },
            ]}
          />
        </Card>
        <CodeWindow
          filename="backend/app/Http/Controllers/QueueController.php"
          language="php"
          code={rcQueue}
          highlight={["$today->dayOfWeek === $schedule->day_of_week", "lessThanOrEqualTo($today)", "isToday()", "lastScore'] <= 40", "concat($upcomingtoAdd)"]}
          notes={[
            { match: "$today->dayOfWeek ===", text: "No queue on rest days: the schedule is respected." },
            { match: "lessThanOrEqualTo($today)", text: "Due or overdue: it goes in today's queue." },
            { match: "isToday()", text: "Reviewed today already? Not offered again." },
            { match: "lastScore'] <= 40", text: "Weak topics (scored 40 or less) are next in line…" },
            { match: "concat($upcomingtoAdd)", text: "…and fill any spare slots in a light day." },
            { match: "take($sessionSize", text: "Never more than the session size the learner chose." },
          ]}
        />
      </Section>

      <Section>
        <CardHeader title="Streaks that mean something" subtitle="Only a review from the queue, on a study day, once per day" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)] items-start">
          <Card className="bg-panel/80">
            <Label className="mb-4">Try it · study days Mon, Wed, Fri</Label>
            <StreakWeek />
          </Card>
          <CodeWindow
            notesBelow
            filename="backend/app/Http/Controllers/ReviewController.php"
            language="php"
            code={rcStreak}
            highlight={["'score' => 'required|integer|min:0|max:100'", "findOrFail", "$service->process", "$data['from_queue'] && $isStudyDay", "isSameDay($today)"]}
            notes={[
              { match: "min:0|max:100", text: "Scores are validated server-side." },
              { match: "findOrFail", text: "Scoped to the signed-in user: you can't review someone else's topic." },
              { match: "$service->process", text: "SM-2 runs right after the review is saved." },
              { match: "isSameDay($today)", text: "One streak point per day, however many reviews." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <CardHeader title="The API and the data" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <Label className="mb-4">REST routes · routes/api.php</Label>
            <ul className="space-y-1.5" role="list">
              {routes.map((r) => (
                <li key={r.path} className="flex items-center gap-3 rounded border border-border bg-background px-3 py-1.5 font-mono text-xs">
                  <span className={cn("w-10 shrink-0 text-[10px] font-semibold", r.method === "GET" ? "text-sky-300" : "text-amber-300")}>{r.method}</span>
                  <span className="flex-1 text-foreground">{r.path}</span>
                  {r.auth ? (
                    <Lock className="h-3.5 w-3.5 text-accent" aria-label="requires a Sanctum token" />
                  ) : (
                    <LockOpen className="h-3.5 w-3.5 text-muted" aria-label="public" />
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-muted">
              <Lock className="inline h-3 w-3 text-accent" aria-hidden="true" /> behind <span className="font-mono">auth:sanctum</span>
            </p>
          </Card>
          <Card>
            <Label className="mb-4">Data model</Label>
            <div className="flex flex-col items-center gap-0">
              <div className="w-full max-w-[220px] rounded-lg border border-accent/40 bg-accent/5 px-4 py-3 text-center">
                <p className="font-mono text-sm text-foreground">User</p>
                <p className="font-mono text-[10px] text-muted">streak · last_streak_date</p>
              </div>
              <FlowArrow vertical />
              <div className="grid w-full grid-cols-3 gap-2">
                {[
                  { t: "Topic", s: "easiness_factor · repetition_count · interval · next_review_date", hot: true },
                  { t: "StudySchedule", s: "day_of_week" },
                  { t: "SessionSize", s: "topics per session" },
                ].map((m) => (
                  <div key={m.t} className={cn("rounded-lg border px-2 py-3 text-center", m.hot ? "border-amber-300/40 bg-amber-300/5" : "border-border bg-background")}>
                    <p className="font-mono text-xs text-foreground">{m.t}</p>
                    <p className="mt-1 font-mono text-[9px] leading-snug text-muted">{m.s}</p>
                  </div>
                ))}
              </div>
              <div className="grid w-full grid-cols-3 gap-2">
                <FlowArrow vertical />
              </div>
              <div className="grid w-full grid-cols-3 gap-2">
                <div className="rounded-lg border border-border bg-background px-2 py-3 text-center">
                  <p className="font-mono text-xs text-foreground">Review</p>
                  <p className="mt-1 font-mono text-[9px] text-muted">score · notes</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              SM-2 state lives on the topic, so the queue is a single date comparison. Every review is kept, which powers the per-topic stats.
            </p>
          </Card>
        </div>
      </Section>

      <StackLayers
        layers={[
          { label: "Frontend", items: ["React", "Vite", "React Router"] },
          { label: "Backend", items: ["Laravel", "PHP", "Sanctum"] },
          { label: "Data", items: ["MySQL", "Eloquent ORM"] },
          { label: "API", items: ["REST + JSON", "Sanctum tokens", "Frontend on Vercel"] },
        ]}
      />

      <Section>
        <Card>
          <CardHeader title="Outcome" />
          <Prose>
            <p>
              A working learning platform that turns topic reviews into a routine: you choose your days, Recall chooses what to
              review, and the gaps between reviews grow as your memory gets stronger.
            </p>
          </Prose>
        </Card>
      </Section>

      <Closing name="Recall" headline="Try a review, or read how it schedules them." live={LIVE} github={GITHUB} />
    </PageShell>
  );
}
