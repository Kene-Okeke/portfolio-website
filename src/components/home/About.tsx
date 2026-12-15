import Image from "next/image";
import { principles, siteConfig } from "@/data/site";
import { stackGroups } from "@/data/stack";
import { educationItems } from "@/data/education";
import { ChevronLink } from "@/components/site/Buttons";
import { Reveal } from "@/components/site/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-canvas-alt py-20 md:py-28">
      <div className="mx-auto max-w-[1024px] px-5">
        {/* Intro */}
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[28px] bg-hairline">
              <Image
                src="/profile.jpg"
                alt={`Portrait of ${siteConfig.fullName}`}
                fill
                sizes="(max-width: 768px) 80vw, 380px"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="type-eyebrow text-ink-secondary">About</p>
            <h2 id="about-title" className="type-display mt-2 text-ink">
              Hi, I&apos;m Kene.
            </h2>
            <div className="mt-6 space-y-4 text-[19px] leading-[1.5] tracking-[-0.012em] text-ink-secondary">
              <p>
                I&apos;m a full-stack engineer with a BSc in Information Technology from the University of Ghana. I
                care most about the unglamorous last mile: getting software running reliably for real people.
              </p>
              <p>
                That&apos;s why I built <span className="text-ink">Vibe Deploy</span>, and why I run{" "}
                <span className="text-ink">Shop Eleven</span>&apos;s production infrastructure myself. I work
                remotely on WAT (UTC+1) and have collaborated with teams and clients across several time zones.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2">
              <ChevronLink href={siteConfig.github}>GitHub</ChevronLink>
              <ChevronLink href={siteConfig.linkedin}>LinkedIn</ChevronLink>
              <ChevronLink href={siteConfig.resume}>Résumé</ChevronLink>
            </div>
          </Reveal>
        </div>

        {/* Principles */}
        <ul className="mt-20 grid gap-3 md:grid-cols-3 md:gap-4">
          {principles.map((pr, i) => (
            <Reveal as="li" key={pr.title} delay={i * 0.08} className="rounded-[24px] bg-canvas p-8">
              <h3 className="text-[24px] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">{pr.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.5] tracking-[-0.01em] text-ink-secondary">{pr.body}</p>
            </Reveal>
          ))}
        </ul>

        {/* Toolbox: Apple "tech specs" style */}
        <Reveal className="mt-24">
          <h3 id="stack" className="type-headline text-ink">
            Toolbox.
          </h3>
        </Reveal>
        <dl className="mt-8 border-t border-hairline">
          {stackGroups.map((group) => (
            <Reveal key={group.category} y={14} className="grid gap-3 border-b border-hairline py-6 md:grid-cols-[240px_1fr]">
              <dt className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{group.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-canvas px-3.5 py-1.5 text-[14px] tracking-[-0.005em] text-ink ring-1 ring-black/[0.06]"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* Education */}
        <Reveal className="mt-24">
          <h3 id="education" className="type-headline text-ink">
            Education & certifications.
          </h3>
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4">
          {educationItems.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 2) * 0.06}
              className="flex flex-col rounded-[24px] bg-canvas p-7"
            >
              <p className="type-eyebrow text-ink-tertiary">{item.type === "degree" ? "Degree" : "Certification"}</p>
              <h4 className="mt-1.5 text-[21px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">{item.title}</h4>
              <p className="mt-1 text-[15px] text-ink-secondary">{item.institution}</p>
              {item.viewUrl && (
                <ChevronLink href={item.viewUrl} className="mt-5 text-[15px]">
                  View credential
                </ChevronLink>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
