import { siteConfig } from "@/data/site";
import { Pill, ChevronLink } from "@/components/site/Buttons";
import { Reveal } from "@/components/site/Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-black py-28 text-center text-night-ink md:py-40">
      <div className="mx-auto max-w-[1024px] px-5">
        <Reveal>
          <p className="type-eyebrow text-night-ink-secondary">{siteConfig.availability}</p>
          <h2 id="contact-title" className="type-hero mx-auto mt-4 max-w-[12ch]">
            Let&apos;s build something <span className="text-spectrum">great.</span>
          </h2>
          <p className="type-lead mx-auto mt-6 max-w-[30em] text-night-ink-secondary">
            I&apos;m looking for a team that ships ambitious products. If that&apos;s you, I&apos;d love to talk.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Pill href={`mailto:${siteConfig.email}`} size="lg">
            Email me
          </Pill>
          <Pill href={siteConfig.linkedin} size="lg" variant="secondary-night">
            Connect on LinkedIn
          </Pill>
        </Reveal>
        <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          <ChevronLink href={siteConfig.resume} night>
            Download résumé
          </ChevronLink>
          <ChevronLink href={siteConfig.github} night>
            GitHub
          </ChevronLink>
        </Reveal>
        <p className="mt-10 text-[15px] text-night-ink-secondary">
          <a href={`mailto:${siteConfig.email}`} className="hover:text-night-ink hover:underline">
            {siteConfig.email}
          </a>
        </p>
      </div>
    </section>
  );
}
