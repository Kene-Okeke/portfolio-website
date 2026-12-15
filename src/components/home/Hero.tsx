import { siteConfig } from "@/data/site";
import { getProjectBySlug } from "@/data/projects";
import { Pill, ChevronLink } from "@/components/site/Buttons";
import { BrowserFrame } from "@/components/site/Frames";
import { AgentTerminal } from "@/components/site/AgentTerminal";
import { Reveal } from "@/components/site/Reveal";

export function Hero() {
  const vibe = getProjectBySlug("vibe-deploy")!;

  return (
    <section className="relative overflow-hidden bg-canvas pt-14 text-center md:pt-24">
      <div className="mx-auto max-w-[1024px] px-5">
        <Reveal y={16}>
          <p className="inline-flex items-center gap-2 rounded-full bg-canvas-alt px-3.5 py-1.5 text-[13px] font-medium text-ink-secondary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30d158] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#30d158]" />
            </span>
            {siteConfig.availability}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="type-eyebrow mt-7 text-ink-secondary">
            {siteConfig.fullName} · {siteConfig.title}
          </p>
          <h1 className="type-hero mx-auto mt-3 max-w-[18ch] text-ink">
            I build software <br className="hidden sm:block" />
            <span className="text-spectrum">that ships.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="type-lead mx-auto mt-6 max-w-[34em] text-ink-secondary">
            Full-stack engineer who takes products from an empty repo to real users: database, API,
            interface and deployment. I founded{" "}
            <span className="text-ink">Vibe Deploy</span>, built and run a store with{" "}
            <span className="text-ink">500+ orders</span>, and have led a{" "}
            <span className="text-ink">four-person team</span>.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Pill href="#work" size="lg">
            See my work
          </Pill>
          <ChevronLink href={siteConfig.resume}>Download résumé</ChevronLink>
        </Reveal>
      </div>

      {/* Product shot */}
      <Reveal delay={0.25} y={60} className="relative mx-auto mt-16 max-w-[1120px] px-5 md:mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[8%] top-[10%] bottom-0 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,10,0.35),rgba(122,90,248,0.18),transparent)] blur-3xl"
        />
        <div className="relative">
          <BrowserFrame
            image={vibe.cover!}
            url={vibe.coverUrl}
            tone="dark"
            preload
            sizes="(max-width: 1120px) 100vw, 1080px"
          />
          <div className="absolute -bottom-10 right-3 hidden w-[46%] max-w-[500px] lg:block xl:-right-10">
            <AgentTerminal compact />
          </div>
        </div>
        <p className="mt-6 text-[13px] text-ink-tertiary lg:mt-16">
          Vibe Deploy and its open-source build agent. Designed, built and launched by me.
        </p>
      </Reveal>
      <div className="h-16 md:h-24" />
    </section>
  );
}
