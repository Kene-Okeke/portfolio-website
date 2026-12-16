"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Coins, Play, RotateCcw, Send, Zap } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import {
  Closing,
  CodeWindow,
  FlowArrow,
  Hero,
  Label,
  PageShell,
  Prose,
  Section,
  Snapshot,
  StackLayers,
} from "@/components/case-study/kit";
import { tmAntiAuto, tmSchema, tmTeamTap, tmTransfer } from "@/data/case-code";
import { cn } from "@/lib/utils";

const GITHUB = "https://github.com/Kene-Okeke/Tap-Munn";

/* ------------------------------------------------------------------ */
/* Playable demo, using the game's own numbers                         */
/* ------------------------------------------------------------------ */

type Coin = { id: number; x: number; y: number; caught: boolean };

const SPAWN_MS = 1200;
const MAX_COINS = 8;
const FALL_STEP = 1.5;
const TICK_MS = 50;
const ENERGY_COST = 2;
const AUTO_TAP_LIMIT = 7;

function TapGame() {
  const [playing, setPlaying] = useState(false);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [tokens, setTokens] = useState(100);
  const [energy, setEnergy] = useState(100);
  const [blocked, setBlocked] = useState(false);
  const taps = useRef<number[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const spawn = window.setInterval(() => {
      setCoins((c) => (c.filter((x) => !x.caught).length < MAX_COINS ? [...c, { id: nextId.current++, x: 8 + Math.random() * 78, y: -8, caught: false }] : c));
    }, SPAWN_MS);
    const fall = window.setInterval(() => {
      setCoins((c) => c.map((x) => (x.caught ? x : { ...x, y: x.y + FALL_STEP })).filter((x) => x.y < 104));
    }, TICK_MS);
    return () => {
      window.clearInterval(spawn);
      window.clearInterval(fall);
    };
  }, [playing]);

  function start() {
    setCoins([]);
    setEnergy(100);
    setBlocked(false);
    taps.current = [];
    setPlaying(true);
  }

  function tap(id: number, now: number) {
    if (!playing || energy <= 0) return;
    const recent = taps.current.filter((t) => now - t < 1000);
    if (recent.length >= AUTO_TAP_LIMIT) {
      setBlocked(true);
      setPlaying(false);
      return;
    }
    taps.current = [...recent, now];
    setCoins((c) => c.map((x) => (x.id === id ? { ...x, caught: true } : x)));
    window.setTimeout(() => {
      setCoins((c) => c.filter((x) => x.id !== id));
      setTokens((t) => t + 1);
      setEnergy((e) => {
        const next = Math.max(0, e - ENERGY_COST);
        if (next === 0) setPlaying(false);
        return next;
      });
    }, 600);
  }

  return (
    <div className="w-full max-w-sm">
      <div className="relative h-[380px] overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-[#1a1208] via-[#0f0d0a] to-[#0b0b0c] select-none">
        {/* HUD */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-3">
          <div className="flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-black/50 px-2.5 py-1">
            <Coins className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span className="font-mono text-xs text-amber-200 tabular-nums">{tokens}</span>
          </div>
          <div className="flex flex-1 items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${energy}%` }} />
            </div>
            <span className="w-7 text-right font-mono text-[10px] text-muted tabular-nums">{energy}</span>
          </div>
        </div>

        {coins.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={(e) => tap(c.id, e.timeStamp)}
            aria-label="Tap coin"
            className={cn(
              "absolute flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 font-bold text-amber-900 shadow-[0_0_18px_rgba(251,191,36,0.45)] transition-[transform,opacity] duration-500",
              c.caught && "scale-150 opacity-0",
            )}
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
          >
            <Coins className="h-5 w-5" aria-hidden="true" />
          </button>
        ))}

        {!playing && coins.length === 0 && (
          <div aria-hidden="true">
            {[
              [18, 22],
              [70, 34],
              [40, 62],
              [82, 74],
              [12, 80],
            ].map(([x, y]) => (
              <span
                key={`${x}-${y}`}
                className="absolute flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-amber-900 shadow-[0_0_18px_rgba(251,191,36,0.45)]"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <Coins className="h-5 w-5" />
              </span>
            ))}
          </div>
        )}

        {!playing && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/55 p-6 text-center backdrop-blur-[1.5px]">
            {blocked ? (
              <>
                <p className="text-sm font-semibold text-accent">Auto-tap detected</p>
                <p className="text-xs text-muted">7 taps inside one second ends the round. Same rule as the real game.</p>
              </>
            ) : energy === 0 ? (
              <>
                <p className="text-sm font-semibold text-foreground">Out of energy</p>
                <p className="text-xs text-muted">Each catch costs 2 energy.</p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-foreground">Catch the falling coins</p>
                <p className="text-xs text-muted">+1 token per coin · −2 energy · no auto-tapping</p>
              </>
            )}
            <button
              type="button"
              onClick={start}
              className="mt-1 inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/15 px-4 py-2 text-xs text-accent hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {blocked || energy === 0 ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {blocked || energy === 0 ? "Play again" : "Play"}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">A working demo built from the game&apos;s real spawn, fall and energy numbers.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Team play: Socket.IO sequence                                       */
/* ------------------------------------------------------------------ */

type Lane = 0 | 1 | 2; // A, server, B
const msgs: { from: Lane; to: Lane | "all"; event: string; data?: string }[] = [
  { from: 0, to: 1, event: "join-session", data: "sessionId" },
  { from: 2, to: 1, event: "player-ready" },
  { from: 1, to: "all", event: "player-ready-update", data: "2/2 ready" },
  { from: 1, to: "all", event: "countdown-started", data: "10" },
  { from: 1, to: "all", event: "team-coin-generated", data: "coin #41" },
  { from: 0, to: 1, event: "team-coin-tap", data: "coin #41" },
  { from: 2, to: 1, event: "team-coin-tap", data: "coin #41 · too late" },
  { from: 1, to: "all", event: "team-token-update", data: "teamTokens: 1 · by A" },
];

const LANES = ["Player A", "Server", "Player B"];

function TeamSequence() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const shown = reduce ? msgs.length : step;

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setStep((s) => (s >= msgs.length + 2 ? 0 : s + 1)), 1100);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  return (
    <div ref={ref}>
      <div className="grid grid-cols-3 text-center">
        {LANES.map((l, i) => (
          <div key={l} className="flex flex-col items-center">
            <span className={cn("rounded-md border px-3 py-1.5 font-mono text-[11px]", i === 1 ? "border-accent/50 bg-accent/10 text-foreground" : "border-border bg-background text-foreground")}>
              {l}
            </span>
          </div>
        ))}
      </div>
      <div className="relative mt-2">
        {/* lifelines */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-3" aria-hidden="true">
          {LANES.map((l) => (
            <div key={l} className="flex justify-center">
              <div className="h-full border-l border-dashed border-border" />
            </div>
          ))}
        </div>
        <ol className="relative space-y-1 py-2">
          {msgs.map((m, i) => {
            const visible = i < shown;
            const current = i === shown - 1;
            const lo = m.to === "all" ? 0 : Math.min(m.from, m.to);
            const hi = m.to === "all" ? 2 : Math.max(m.from, m.to);
            const leftward = m.to !== "all" && m.to < m.from;
            // centres of the three lanes sit at 1/6, 3/6, 5/6
            const left = `${((lo * 2 + 1) / 6) * 100}%`;
            const width = `${((hi - lo) * 2 * 100) / 6}%`;
            const failed = m.data?.includes("too late");
            return (
              <li key={i} className="relative h-9">
                <motion.div
                  initial={false}
                  animate={{ opacity: visible ? 1 : 0.08 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-1/2"
                  style={{ left, width }}
                >
                  <div className={cn("relative h-px", failed ? "bg-muted/50" : current ? "bg-accent" : "bg-border-hover")}>
                    {m.to === "all" ? (
                      <>
                        <span className={cn("absolute -left-1 -top-[7px] text-[10px]", current ? "text-accent" : "text-muted")}>◀</span>
                        <span className={cn("absolute -right-1 -top-[7px] text-[10px]", current ? "text-accent" : "text-muted")}>▶</span>
                      </>
                    ) : (
                      <span className={cn("absolute -top-[7px] text-[10px]", leftward ? "-left-1" : "-right-1", current ? "text-accent" : "text-muted")}>
                        {leftward ? "◀" : "▶"}
                      </span>
                    )}
                    {current && !reduce && (
                      <motion.span
                        className="absolute -top-[3px] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(239,68,68,0.6)]"
                        initial={{ left: leftward ? "100%" : "0%" }}
                        animate={{ left: leftward ? "0%" : "100%" }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                      />
                    )}
                  </div>
                  <p
                    className={cn(
                      "absolute -top-[18px] left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px]",
                      current ? "text-foreground" : "text-muted",
                    )}
                  >
                    <span className={failed ? "line-through" : current ? "text-accent" : ""}>{m.event}</span>
                    {m.data && <span className="ml-1.5 text-muted">{m.data}</span>}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        The server owns the coins. Two players tapping the same coin can&apos;t both score it: the first tap marks it caught, and
        everyone in the room gets the new team total.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Atomic transfer                                                     */
/* ------------------------------------------------------------------ */

const TX_STEPS = ["decrement sender", "increment receiver", "create notification", "record transfer"];

function TransferDemo() {
  const [a, setA] = useState(250);
  const [b, setB] = useState(100);
  const [amount, setAmount] = useState(50);
  const [step, setStep] = useState(-1);
  const [fail, setFail] = useState(false);
  const [result, setResult] = useState<"" | "ok" | "rolled">("");
  const timer = useRef<number | null>(null);
  const start = useRef({ a: 250, b: 100 });

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
  }, []);

  const running = step >= 0 && result === "";

  function send() {
    if (running || amount <= 0 || amount > a) return;
    start.current = { a, b };
    setResult("");
    setStep(0);
    let s = 0;
    timer.current = window.setInterval(() => {
      if (s === 0) setA((v) => v - amount);
      if (s === 1) setB((v) => v + amount);
      if (fail && s === 2) {
        if (timer.current) window.clearInterval(timer.current);
        window.setTimeout(() => {
          setA(start.current.a);
          setB(start.current.b);
          setResult("rolled");
        }, 700);
        return;
      }
      s += 1;
      if (s >= TX_STEPS.length) {
        if (timer.current) window.clearInterval(timer.current);
        setResult("ok");
        return;
      }
      setStep(s);
    }, 750);
  }

  return (
    <div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        {[
          { name: "ada", v: a },
          null,
          { name: "tobi", v: b },
        ].map((w) =>
          w ? (
            <div key={w.name} className="rounded-lg border border-border bg-background p-4 text-center">
              <p className="font-mono text-[11px] text-muted">@{w.name}</p>
              <motion.p key={w.v} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="mt-1 font-mono text-2xl font-bold text-amber-200 tabular-nums">
                {w.v}
              </motion.p>
              <p className="text-[10px] text-muted">tokens</p>
            </div>
          ) : (
            <div key="arrow" className="w-12 sm:w-20">
              <FlowArrow className="w-full" active={running} />
            </div>
          ),
        )}
      </div>

      <div className="mt-4 rounded-lg border border-border bg-[#0b0b0c] p-3 font-mono text-[11px]">
        <p className="text-muted">prisma.$transaction(async (tx) =&gt; {"{"}</p>
        {TX_STEPS.map((s, i) => {
          const done = step > i || (result === "ok" && i <= step);
          const now = step === i && result === "";
          const broke = fail && i === 2 && step === 2;
          return (
            <p
              key={s}
              className={cn(
                "pl-4 transition-colors",
                broke && result !== "" ? "text-accent" : done ? "text-emerald-400" : now ? "text-foreground" : "text-muted/60",
              )}
            >
              {broke && result !== "" ? "✗" : done ? "✓" : now ? "›" : "·"} {s}
              {broke && result !== "" && "  ← throws"}
            </p>
          );
        })}
        <p className="text-muted">{"})"}</p>
        <AnimatePresence>
          {result && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={cn("mt-2", result === "ok" ? "text-emerald-400" : "text-amber-300")}
            >
              {result === "ok" ? "COMMIT · all four writes saved together" : "ROLLBACK · both balances restored, nothing half-done"}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs text-muted">
          Amount
          <input
            type="number"
            min={1}
            max={a}
            value={amount}
            onChange={(e) => setAmount(Math.max(1, Number(e.target.value) || 1))}
            className="w-20 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-muted cursor-pointer">
          <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="accent-[#ef4444]" />
          Make step 3 fail
        </label>
        <button
          type="button"
          onClick={send}
          disabled={running || amount > a}
          className="ml-auto inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs text-accent hover:bg-accent/20 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Send className="h-3.5 w-3.5" /> Send tokens
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Token purchase                                                      */
/* ------------------------------------------------------------------ */

function TokenCalc() {
  const [usd, setUsd] = useState(5);
  const tokens = Math.floor(usd * 100);
  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex-1 rounded-lg border border-border bg-background p-3">
          <Label className="mb-1">You pay</Label>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-muted">$</span>
            <input
              type="number"
              min={0}
              step={0.5}
              value={usd}
              onChange={(e) => setUsd(Math.max(0, Number(e.target.value) || 0))}
              aria-label="Amount in US dollars"
              className="w-full bg-transparent font-mono text-2xl text-foreground focus-visible:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] text-muted">×100</span>
          <FlowArrow className="w-12" />
        </div>
        <div className="flex-1 rounded-lg border border-amber-300/30 bg-amber-300/5 p-3">
          <Label className="mb-1">You get</Label>
          <p className="font-mono text-2xl text-amber-200 tabular-nums">{tokens.toLocaleString()}</p>
        </div>
      </div>
      <p className="mt-2 font-mono text-[10px] text-muted">calculateTokens = Math.floor(amount * 100)</p>

      <Label className="mt-6 mb-3">Every purchase or withdrawal is a Transaction</Label>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
        {["PENDING", "SEEN", "APPROVED", "COMPLETED"].map((s, i, arr) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className={cn("rounded border px-2 py-1", s === "COMPLETED" ? "border-emerald-400/40 text-emerald-400" : "border-border text-foreground")}>{s}</span>
            {i < arr.length - 1 && <span className="text-muted">→</span>}
          </span>
        ))}
        <span className="ml-2 rounded border border-accent/40 px-2 py-1 text-accent">REJECTED</span>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">
        Methods are modelled as BANK, CRYPTO or FLUTTERWAVE, with a reference field for the provider&apos;s reference or a crypto
        transaction hash. In the current build, the card payment step is simulated.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function TapMunnCaseStudy() {
  return (
    <PageShell>
      <Hero
        name="Tap Mun'n"
        tagline="Tap, earn, and play as a team"
        description="A browser game where you catch falling coins to earn tokens, solo or with a team in real time. Behind the game sits a token economy: wallets, purchases, withdrawals, transfers between players and notifications, all on PostgreSQL through Prisma."
        meta={[
          { label: "Role", value: "Full-stack engineer" },
          { label: "Stack", value: "Next.js · Socket.IO · Prisma · PostgreSQL" },
          { label: "Status", value: "In development" },
          { label: "Category", value: "Real-time web game" },
        ]}
        links={{ github: GITHUB }}
        visual={<TapGame />}
      />

      <Snapshot
        items={[
          { number: "1.2s", title: "Coin spawn", description: "A new coin every 1,200 ms, with at most 8 on screen." },
          { number: "7/s", title: "Auto-tap limit", description: "Seven taps inside one second ends the round." },
          { number: "5 min", title: "Team rounds", description: "Server-timed games after a 10-second countdown." },
          { number: "9", title: "Prisma models", description: "Users, teams, sessions, transactions, transfers, notifications and more." },
        ]}
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader title="The Challenge" />
            <Prose>
              <p>
                A tap game feels simple, but the moment tokens have value, every tap is a write that has to be fair. Two players
                can&apos;t score the same coin. A transfer can&apos;t take tokens from one wallet without landing them in another. And
                a script tapping 30 times a second shouldn&apos;t win.
              </p>
            </Prose>
          </Card>
          <Card>
            <CardHeader title="The Approach" />
            <Prose>
              <p>
                Keep authority on the server. In team play, a Socket.IO server owns the session, the timer and every coin.
                Money-like operations go through Prisma transactions so they either fully happen or don&apos;t happen at all. The
                client guards against auto-tapping before a tap ever counts.
              </p>
            </Prose>
          </Card>
        </div>
      </Section>

      <Section>
        <CardHeader title="Team play, in real time" subtitle="The Socket.IO events behind one team round" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <Card className="bg-panel/80 pt-8">
            <TeamSequence />
          </Card>
          <CodeWindow
            notesBelow
            filename="server.js"
            language="javascript"
            code={tmTeamTap}
            highlight={["!c.caught", "caught = true", "teamTokens = (sessionData.teamTokens", "io.to(sessionId).emit"]}
            notes={[
              { match: "!c.caught", text: "Only an uncaught coin can be scored." },
              { match: "individualContributions[userId]++", text: "Who earned what, for the end-of-game split." },
              { match: "io.to(sessionId).emit", text: "One broadcast keeps every screen in sync." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <CardHeader title="Sending tokens, all or nothing" subtitle="Four writes, one database transaction" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
          <Card className="bg-panel/80">
            <TransferDemo />
          </Card>
          <CodeWindow
            notesBelow
            filename="app/api/team-up/tokens/route.js"
            language="javascript"
            code={tmTransfer}
            highlight={["prisma.$transaction", "decrement", "increment", "tx.tokenTransfer.create"]}
            notes={[
              { match: "prisma.$transaction", text: "Everything inside commits together or rolls back together." },
              { match: "decrement", text: "Atomic in-database arithmetic, no read-modify-write race." },
              { match: "tx.notification.create", text: "The receiver is told in the same transaction." },
              { match: "tx.tokenTransfer.create", text: "An audit trail of every transfer." },
            ]}
          />
        </div>
      </Section>

      <Section>
        <CardHeader title="Fair play" subtitle="The tap handler the demo above is built from" />
        <CodeWindow
          filename="app/main-game/page.js"
          language="javascript"
          code={tmAntiAuto}
          highlight={["now - ts < 1000", "recentTaps.length >= 7", "energy: Math.max(0, prev.energy - 2)"]}
          notes={[
            { match: "energy <= 0", text: "No energy, no taps." },
            { match: "recentTaps.length >= 7", text: "A sliding one-second window catches auto-tappers." },
            { match: "Remove coin and add token", text: "A short collect animation before the token lands." },
            { match: "prev.energy - 2", text: "Every catch costs energy, so sessions stay short." },
          ]}
        />
      </Section>

      <Section>
        <CardHeader title="The economy" subtitle="Tokens in, tokens out" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
          <Card className="bg-panel/80">
            <TokenCalc />
          </Card>
          <CodeWindow
            notesBelow
            filename="prisma/schema.prisma"
            language="prisma"
            code={tmSchema}
            highlight={["tokens        Int       @default(100)", "kycStatus", "paymentMethod", "reference"]}
            notes={[
              { match: "@default(100)", text: "Every new player starts with 100 tokens." },
              { match: "kycStatus", text: "Identity checks modelled before withdrawals." },
              { match: "sentTokenTransfers", text: "Transfers are relations, so history is queryable." },
            ]}
          />
        </div>
      </Section>

      <StackLayers
        layers={[
          { label: "Frontend", items: ["Next.js (App Router)", "React", "Tailwind CSS"] },
          { label: "Real time", items: ["Socket.IO", "Custom Node server"] },
          { label: "Data", items: ["Prisma", "PostgreSQL"] },
          { label: "Game", items: ["Energy system", "Auto-tap guard", "Team sessions"] },
        ]}
      />

      <Section>
        <Card>
          <CardHeader title="Where it stands" />
          <Prose>
            <p>
              The solo game, team rounds over Socket.IO, wallets, token transfers and the transaction model are built. Next up:
              wiring a live payment provider in place of the simulated purchase step, leaderboards and mobile polish.
            </p>
          </Prose>
        </Card>
      </Section>

      <Closing name="Tap Mun'n" headline="Read the game, the socket server and the schema." github={GITHUB} />
    </PageShell>
  );
}
