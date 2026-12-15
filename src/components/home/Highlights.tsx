import { highlights } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";

export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="bg-canvas-alt py-20 md:py-28">
      <div className="mx-auto max-w-[1024px] px-5">
        <Reveal>
          <h2 id="highlights-title" className="type-headline max-w-[16ch] text-ink">
            Real products. <span className="text-ink-tertiary">Real numbers.</span>
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.value} delay={i * 0.08}>
              <p>
                <span className="block text-[56px] leading-none font-bold tracking-[-0.045em] text-ink md:text-[64px]">
                  {h.value}
                </span>
                <span className="mt-3 block text-[17px] leading-[1.4] tracking-[-0.01em] text-ink-secondary">
                  {h.label}
                </span>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
