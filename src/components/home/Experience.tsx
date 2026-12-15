import Link from "next/link";
import { experience } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-[1024px] px-5">
        <Reveal>
          <p className="type-eyebrow text-ink-secondary">Experience</p>
          <h2 id="experience-title" className="type-display mt-2 max-w-[16ch] text-ink">
            Founder, lead, <span className="text-ink-tertiary">engineer.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 border-t border-hairline">
          {experience.map((role) => (
            <Reveal
              as="li"
              key={role.company}
              y={18}
              className="grid gap-x-10 gap-y-2 border-b border-hairline py-9 md:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="text-[15px] font-medium text-ink-secondary">{role.period}</p>
                <p className="text-[13px] text-ink-tertiary">{role.place}</p>
              </div>
              <div>
                <h3 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.025em] text-ink">
                  {role.href ? (
                    <Link href={role.href} className="hover:text-link">
                      {role.company}
                    </Link>
                  ) : (
                    role.company
                  )}
                </h3>
                <p className="mt-0.5 text-[17px] text-ink-secondary">{role.title}</p>
                <p className="mt-4 max-w-[42em] text-[17px] leading-[1.5] tracking-[-0.01em] text-ink">{role.summary}</p>
                {role.points && (
                  <ul className="mt-3 max-w-[42em] space-y-2">
                    {role.points.map((point) => (
                      <li key={point} className="relative pl-5 text-[16px] leading-[1.5] text-ink-secondary">
                        <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-1 w-1 rounded-full bg-ink-tertiary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
