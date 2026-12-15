import Link from "next/link";
import type { Block, Project } from "@/data/projects";
import { getNextProject } from "@/data/projects";
import { Pill, ChevronLink } from "@/components/site/Buttons";
import { BrowserFrame, PhoneFrame } from "@/components/site/Frames";
import { AgentTerminal } from "@/components/site/AgentTerminal";
import { Reveal } from "@/components/site/Reveal";
import { GitHubIcon } from "@/components/ui/icons";
import { LocalNav } from "./LocalNav";
import { CodePanel } from "./CodePanel";
import { cn } from "@/lib/utils";

const SECTION_LABELS: Record<string, string> = {
  overview: "Overview",
  "how-it-works": "How it works",
  features: "Features",
  engineering: "Engineering",
  specs: "Tech specs",
};

function Eyebrow({ children, night }: { children: React.ReactNode; night?: boolean }) {
  return <p className={cn("type-eyebrow", night ? "text-night-ink-secondary" : "text-ink-secondary")}>{children}</p>;
}

function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-[1024px] px-5", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

function BlockView({ block, project }: { block: Block; project: Project }) {
  const dark = project.tone === "dark";

  switch (block.kind) {
    case "story":
      return (
        <section id={block.id} className="bg-canvas py-20 md:py-32">
          <Container>
            <Reveal>
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <h2 className="type-display mt-2 max-w-[18ch] text-ink">{block.title}</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:ml-auto md:max-w-[640px]">
              {block.body.map((para, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className="text-[19px] leading-[1.55] tracking-[-0.012em] text-ink-secondary md:text-[21px]">{para}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      );

    case "statement":
      return (
        <section className="bg-canvas py-20 md:py-28">
          <Container>
            <Reveal>
              <p className="type-headline mx-auto max-w-[22ch] text-center text-ink">
                {block.text.split(". ").map((sentence, i, all) => (
                  <span key={i} className={i === 0 ? "text-ink" : "text-ink-tertiary"}>
                    {sentence}
                    {i < all.length - 1 ? ". " : ""}
                  </span>
                ))}
              </p>
            </Reveal>
          </Container>
        </section>
      );

    case "image":
      return (
        <section className="bg-canvas pb-20 md:pb-28">
          <div className="mx-auto max-w-[1120px] px-5">
            <Reveal y={48}>
              <BrowserFrame image={block.image} url={block.url} tone={dark ? "dark" : "light"} />
              {block.caption && <p className="mt-5 text-center text-[15px] text-ink-tertiary">{block.caption}</p>}
            </Reveal>
          </div>
        </section>
      );

    case "pair":
      return (
        <section className="bg-canvas-alt py-20 md:py-28">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className={cn("grid gap-6 md:grid-cols-2", block.frame === "phone" ? "gap-10 md:gap-6" : "items-start")}>
              {block.images.map((img, i) => (
                <Reveal key={img.src} delay={i * 0.1} y={40}>
                  {block.frame === "phone" ? (
                    <PhoneFrame image={img} />
                  ) : (
                    <BrowserFrame image={img} tone={dark ? "dark" : "light"} sizes="(max-width: 768px) 100vw, 540px" />
                  )}
                </Reveal>
              ))}
            </div>
            {block.caption && (
              <Reveal>
                <p className="mx-auto mt-8 max-w-[40em] text-center text-[15px] text-ink-tertiary">{block.caption}</p>
              </Reveal>
            )}
          </div>
        </section>
      );

    case "steps":
      return (
        <section id={block.id} className="bg-canvas-alt py-20 md:py-32">
          <Container>
            <Reveal>
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <h2 className="type-display mt-2 max-w-[18ch] text-ink">{block.title}</h2>
              {block.intro && (
                <p className="mt-5 max-w-[36em] text-[19px] leading-[1.5] tracking-[-0.012em] text-ink-secondary">
                  {block.intro}
                </p>
              )}
            </Reveal>
            <ol className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
              {block.steps.map((step, i) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={(i % 3) * 0.07}
                  className="relative rounded-[24px] bg-canvas p-7 md:p-8"
                >
                  <span
                    className="block text-[15px] font-semibold tabular-nums"
                    style={{ color: project.accent === "#ffd60a" ? "#b38f00" : project.accent }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[24px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">{step.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-[1.5] tracking-[-0.01em] text-ink-secondary">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      );

    case "features":
      return (
        <section id={block.id} className="bg-canvas py-20 md:py-32">
          <Container>
            <Reveal>
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <h2 className="type-display mt-2 max-w-[18ch] text-ink">{block.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-x-12 gap-y-12 border-t border-hairline pt-12 sm:grid-cols-2">
              {block.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={(i % 2) * 0.07}>
                  <h3 className="text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-[17px] leading-[1.55] tracking-[-0.01em] text-ink-secondary">{item.body}</p>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      );

    case "decisions":
      return (
        <section id={block.id} className="bg-black py-20 text-night-ink md:py-32">
          <Container>
            <Reveal>
              <Eyebrow night>{block.eyebrow}</Eyebrow>
              <h2 className="type-display mt-2 max-w-[18ch]">{block.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-3 md:grid-cols-2 md:gap-4">
              {block.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className="rounded-[24px] bg-night-raised p-8 md:p-10">
                  <h3 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.025em]" style={{ color: project.accent }}>
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-[1.55] tracking-[-0.01em] text-night-ink-secondary">{item.body}</p>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      );

    case "code":
      return (
        <section className="bg-canvas-alt py-20 md:py-32">
          <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <Reveal className="lg:sticky lg:top-36">
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <h2 className="type-headline mt-2 text-ink">{block.title}</h2>
              <p className="mt-5 text-[17px] leading-[1.55] tracking-[-0.01em] text-ink-secondary">{block.body}</p>
            </Reveal>
            <Reveal delay={0.08} className="min-w-0">
              <CodePanel filename={block.filename} code={block.code} />
            </Reveal>
          </Container>
        </section>
      );

    case "terminal":
      return (
        <section className="bg-black py-20 text-center text-night-ink md:py-32">
          <Container>
            <Reveal>
              <Eyebrow night>{block.eyebrow}</Eyebrow>
              <h2 className="type-display mx-auto mt-2 max-w-[16ch]">{block.title}</h2>
              <p className="mx-auto mt-5 max-w-[36em] text-[17px] leading-[1.5] text-night-ink-secondary">{block.body}</p>
            </Reveal>
            <Reveal delay={0.1} y={40} className="mx-auto mt-12 max-w-[760px]">
              <AgentTerminal />
            </Reveal>
          </Container>
        </section>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function CaseStudy({ project }: { project: Project }) {
  const dark = project.tone === "dark";
  const next = getNextProject(project.slug);

  const sectionIds = project.blocks
    .map((b) => ("id" in b ? b.id : undefined))
    .filter((id): id is string => Boolean(id));
  const sections = [...sectionIds, "specs"].map((id) => ({ id, label: SECTION_LABELS[id] ?? id }));

  const cta = project.liveUrl
    ? { href: project.liveUrl, label: "Visit site" }
    : project.githubUrl
      ? { href: project.githubUrl, label: "View code" }
      : undefined;

  return (
    <article id="top">
      <LocalNav name={project.name} sections={sections} cta={cta} />

      {/* Hero */}
      <header className={cn("pt-16 text-center md:pt-24", dark ? "bg-black text-night-ink" : "bg-canvas text-ink")}>
        <Container>
          <Reveal y={16}>
            <Eyebrow night={dark}>
              {project.role}
              {project.year ? ` · ${project.year}` : ""}
            </Eyebrow>
            <h1 className="type-hero mt-3">{project.name}</h1>
            <p
              className="type-headline mx-auto mt-3 max-w-[20ch]"
              style={{ color: dark ? project.accent : undefined }}
            >
              {project.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className={cn(
                "type-lead mx-auto mt-7 max-w-[36em]",
                dark ? "text-night-ink-secondary" : "text-ink-secondary",
              )}
            >
              {project.summary}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {project.liveUrl && (
              <Pill href={project.liveUrl} size="lg">
                Visit {new URL(project.liveUrl).hostname.replace(/^www\./, "")}
              </Pill>
            )}
            {project.githubUrl && (
              <Pill href={project.githubUrl} size="lg" variant={dark ? "secondary-night" : "secondary"}>
                <GitHubIcon className="h-[18px] w-[18px]" />
                {project.slug === "vibe-agent" ? "Star on GitHub" : "View source"}
              </Pill>
            )}
          </Reveal>
        </Container>

        {project.cover ? (
          <Reveal delay={0.22} y={60} className="relative mx-auto mt-16 max-w-[1120px] px-5 md:mt-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] top-[15%] bottom-0 rounded-full blur-3xl"
              style={{ background: `radial-gradient(closest-side, ${project.accent}55, transparent)` }}
            />
            <div className="relative -mb-24 md:-mb-32">
              <BrowserFrame
                image={project.cover}
                url={project.coverUrl}
                tone={dark ? "dark" : "light"}
                preload
                sizes="(max-width: 1120px) 100vw, 1080px"
              />
            </div>
          </Reveal>
        ) : (
          <div className="h-20 md:h-28" />
        )}
      </header>
      {project.cover && <div className="h-32 bg-canvas md:h-40" aria-hidden="true" />}

      {/* At a glance */}
      <section aria-label="At a glance" className="bg-canvas pb-16 md:pb-24">
        <Container>
          <ul className="grid gap-x-8 gap-y-10 border-y border-hairline py-12 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((m, i) => (
              <Reveal as="li" key={m.label} delay={i * 0.06}>
                <p className="text-[44px] leading-none font-bold tracking-[-0.045em] text-ink md:text-[52px]">{m.value}</p>
                <p className="mt-3 text-[15px] leading-[1.45] text-ink-secondary">{m.label}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {project.blocks.map((block, i) => (
        <BlockView key={i} block={block} project={project} />
      ))}

      {/* Tech specs */}
      <section id="specs" className="bg-canvas py-20 md:py-32">
        <Container>
          <Reveal>
            <h2 className="type-display text-ink">Tech specs</h2>
          </Reveal>
          <dl className="mt-10 border-t border-hairline">
            {project.specs.map((spec) => (
              <Reveal key={spec.label} y={12} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[240px_1fr]">
                <dt className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{spec.label}</dt>
                <dd className="text-[17px] leading-[1.6] tracking-[-0.01em] text-ink-secondary">
                  {spec.items.join(" · ")}
                </dd>
              </Reveal>
            ))}
            <Reveal y={12} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[240px_1fr]">
              <dt className="text-[17px] font-semibold tracking-[-0.01em] text-ink">Links</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-1">
                {project.liveUrl && <ChevronLink href={project.liveUrl}>Live site</ChevronLink>}
                {project.githubUrl && <ChevronLink href={project.githubUrl}>Source on GitHub</ChevronLink>}
              </dd>
            </Reveal>
          </dl>
        </Container>
      </section>

      {/* Next */}
      <section className="bg-canvas pb-20 md:pb-28">
        <div className="mx-auto max-w-[1280px] px-3 md:px-4">
          <Link
            href={`/projects/${next.slug}`}
            className={cn(
              "group block rounded-[28px] px-8 py-16 text-center transition-colors md:py-24",
              next.tone === "dark" ? "bg-black text-night-ink" : "bg-canvas-alt text-ink",
            )}
          >
            <p className={cn("type-eyebrow", next.tone === "dark" ? "text-night-ink-secondary" : "text-ink-secondary")}>
              Next case study
            </p>
            <p className="type-display mt-2">{next.name}</p>
            <p
              className={cn("type-lead mx-auto mt-3 max-w-[26em]", next.tone === "dark" ? "text-night-ink-secondary" : "text-ink-secondary")}
            >
              {next.tagline}
            </p>
            <span
              className={cn(
                "mt-6 inline-flex items-center gap-1 text-[17px] group-hover:underline",
                next.tone === "dark" ? "text-link-on-night" : "text-link",
              )}
            >
              Read the case study
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                ›
              </span>
            </span>
          </Link>
          <div className="mt-8 text-center">
            <ChevronLink href="/#work">All work</ChevronLink>
          </div>
        </div>
      </section>
    </article>
  );
}
