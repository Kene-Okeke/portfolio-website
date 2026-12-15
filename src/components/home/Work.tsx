import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, type Project } from "@/data/projects";
import { ChevronLink } from "@/components/site/Buttons";
import { BrowserFrame } from "@/components/site/Frames";
import { AgentTerminal } from "@/components/site/AgentTerminal";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

function p(slug: string): Project {
  const project = getProjectBySlug(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}

type TileProps = {
  project: Project;
  headline: React.ReactNode;
  copy?: string;
  bg: string;
  night?: boolean;
  wide?: boolean;
  visual?: React.ReactNode;
  showLive?: boolean;
  className?: string;
};

/** An apple.com-style product tile: text on top, a product shot bleeding off the bottom. */
function Tile({ project, headline, copy, bg, night, wide, visual, showLive = true, className }: TileProps) {
  const href = `/projects/${project.slug}`;

  return (
    <Reveal
      as="li"
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[28px] text-center",
        wide ? "md:min-h-[720px] md:col-span-2" : "md:min-h-[580px]",
        night ? "text-night-ink" : "text-ink",
        bg,
        className,
      )}
    >
      <div className={cn("relative z-10 px-6 pt-12", wide ? "md:pt-16" : "md:pt-14")}>
        <p className={cn("type-eyebrow", night ? "text-night-ink-secondary" : "text-ink-secondary")}>
          {project.name}
          <span className="mx-1.5 opacity-50">·</span>
          {project.kind}
        </p>
        <h3 className={cn("mx-auto mt-2 max-w-[16ch]", wide ? "type-display" : "type-headline")}>{headline}</h3>
        {copy && (
          <p
            className={cn(
              "mx-auto mt-4 max-w-[30em] text-[17px] leading-[1.45] tracking-[-0.01em]",
              night ? "text-night-ink-secondary" : "text-ink-secondary",
            )}
          >
            {copy}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          <ChevronLink href={href} night={night}>
            Read the case study
          </ChevronLink>
          {showLive && project.liveUrl && (
            <ChevronLink href={project.liveUrl} night={night}>
              Visit site
            </ChevronLink>
          )}
          {!project.liveUrl && project.githubUrl && (
            <ChevronLink href={project.githubUrl} night={night}>
              View code
            </ChevronLink>
          )}
        </div>
      </div>
      {visual && (
        <div className="relative mt-10 flex flex-1 items-end justify-center px-6 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 md:px-10">
          {visual}
        </div>
      )}
      {/* Whole-tile hit area for pointer users; links above stay focusable for keyboards */}
      <Link href={href} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-0" />
    </Reveal>
  );
}

function BleedShot({ project, tone = "light", max = "max-w-[920px]" }: { project: Project; tone?: "light" | "dark"; max?: string }) {
  if (!project.cover) return null;
  return (
    <div className={cn("w-full -mb-16 md:-mb-24", max)}>
      <BrowserFrame image={project.cover} url={project.coverUrl} tone={tone} sizes="(max-width: 768px) 100vw, 920px" />
    </div>
  );
}

export function Work() {
  const vibeDeploy = p("vibe-deploy");
  const vibeAgent = p("vibe-agent");
  const shop = p("shop-eleven");
  const tap = p("tap-munn");
  const recall = p("recall");
  const garden = p("garden-of-becoming");
  const adrf = p("adrf-group");
  const spring = p("tryspring");

  return (
    <section id="work" aria-labelledby="work-title" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-[1024px] px-5">
        <Reveal>
          <p className="type-eyebrow text-ink-secondary">Selected work</p>
          <h2 id="work-title" className="type-display mt-2 max-w-[14ch] text-ink">
            Products I&apos;ve built. <span className="text-ink-tertiary">And shipped.</span>
          </h2>
        </Reveal>
      </div>

      <ul className="mx-auto mt-12 grid max-w-[1280px] gap-3 px-3 md:mt-16 md:grid-cols-2 md:gap-4 md:px-4">
        <Tile
          wide
          night
          project={vibeDeploy}
          bg="bg-black"
          headline={
            <>
              Built it with AI? <span className="text-sunrise">Get it live.</span>
            </>
          }
          copy="My startup. Upload a ZIP of an app made with Cursor, Lovable or ChatGPT, and get a live URL. It needs no git, no Dockerfile and no server."
          visual={<BleedShot project={vibeDeploy} tone="dark" />}
        />

        <Tile
          night
          project={vibeAgent}
          bg="bg-[#0b0b0c]"
          headline={
            <>
              An AI that ships <span className="text-[#2997ff]">containers.</span>
            </>
          }
          copy="The open-source Python engine behind Vibe Deploy. Rules first, the LLM for the gaps, and guardrails throughout."
          visual={
            <div className="w-full max-w-[460px] -mb-6 text-left">
              <AgentTerminal compact />
            </div>
          }
        />

        <Tile
          project={shop}
          bg="bg-canvas-alt"
          headline={
            <>
              500+ orders. <span className="text-ink-tertiary">One developer.</span>
            </>
          }
          copy="A live e-commerce business I built and run on AWS, with WhatsApp checkout."
          visual={<BleedShot project={shop} max="max-w-[600px]" />}
        />

        <Tile
          night
          project={recall}
          bg="bg-[#1c1712]"
          headline={
            <>
              Remember <span className="text-[#ff9f0a]">what matters.</span>
            </>
          }
          copy="Spaced repetition with a Dockerised Laravel API, CI/CD and Grafana monitoring."
          visual={<BleedShot project={recall} tone="dark" max="max-w-[520px]" />}
        />

        <Tile
          night
          project={tap}
          bg="bg-[#05140b]"
          headline={
            <>
              Real-time play. <span className="text-[#30d158]">Real money.</span>
            </>
          }
          copy="A multiplayer tap game with Socket.IO, a wallet ledger and Flutterwave payments."
          visual={<BleedShot project={tap} tone="dark" max="max-w-[520px]" />}
        />
      </ul>

      {/* Client work */}
      <div className="mx-auto mt-24 max-w-[1024px] px-5">
        <Reveal>
          <p className="type-eyebrow text-ink-secondary">Client work · MC Tech Web Agency</p>
          <h3 className="type-headline mt-2 max-w-[18ch] text-ink">
            Shipped for businesses. <span className="text-ink-tertiary">Measured in results.</span>
          </h3>
        </Reveal>
      </div>
      <ul className="mx-auto mt-10 grid max-w-[1280px] gap-3 px-3 md:grid-cols-3 md:gap-4 md:px-4">
        <ClientCard project={garden} className="bg-[#eaf6ec]">
          <p className="text-[72px] leading-none font-bold tracking-[-0.05em] text-[#1f7a3a]">$10K+</p>
          <p className="mt-2 text-[15px] text-[#1f7a3a]/80">in the first 90 days</p>
        </ClientCard>
        <ClientCard project={adrf} className="bg-canvas-alt">
          {adrf.cover && (
            <div className="overflow-hidden rounded-[12px] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)]">
              <Image
                src={adrf.cover.src}
                alt={adrf.cover.alt}
                width={adrf.cover.width}
                height={adrf.cover.height}
                sizes="(max-width: 768px) 100vw, 400px"
                className="block h-auto w-full"
              />
            </div>
          )}
        </ClientCard>
        <ClientCard project={spring} className="bg-[#070708]" night>
          <p
            className="bg-clip-text font-serif text-[52px] font-bold tracking-[0.18em] text-transparent"
            style={{ backgroundImage: "linear-gradient(180deg, #f5e3a1, #c9a227)" }}
          >
            SPRING
          </p>
          <p className="mt-2 text-[10px] tracking-[0.35em] text-[#c9a227]/80">POWERING THE FUTURE OF FINANCIAL SERVICES</p>
        </ClientCard>
      </ul>
    </section>
  );
}

function ClientCard({
  project,
  className,
  night,
  children,
}: {
  project: Project;
  className?: string;
  night?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      as="li"
      className={cn(
        "group relative flex min-h-[380px] md:min-h-[440px] flex-col overflow-hidden rounded-[28px] p-8",
        night ? "text-night-ink" : "text-ink",
        className,
      )}
    >
      <p className={cn("type-eyebrow", night ? "text-night-ink-secondary" : "text-ink-secondary")}>{project.kind}</p>
      <h4 className="mt-1.5 text-[28px] leading-[1.1] font-bold tracking-[-0.03em]">{project.name}</h4>
      <p className={cn("mt-3 text-[15px] leading-[1.45]", night ? "text-night-ink-secondary" : "text-ink-secondary")}>
        {project.tagline}
      </p>
      <div className="flex flex-1 flex-col items-center justify-center py-8 text-center transition-transform duration-700 group-hover:scale-[1.02]">
        {children}
      </div>
      <div className="relative z-10 flex flex-wrap gap-x-6 gap-y-1">
        <ChevronLink href={`/projects/${project.slug}`} night={night} className="text-[15px]">
          Case study
        </ChevronLink>
        {project.liveUrl && (
          <ChevronLink href={project.liveUrl} night={night} className="text-[15px]">
            Visit site
          </ChevronLink>
        )}
      </div>
      <Link href={`/projects/${project.slug}`} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-0" />
    </Reveal>
  );
}
