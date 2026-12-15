import Link from "next/link";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas-alt text-[12px] leading-[1.5] text-ink-secondary">
      <div className="mx-auto max-w-[1024px] px-5 pt-8 pb-10">
        <div className="grid gap-8 border-b border-hairline pb-8 sm:grid-cols-3">
          <div>
            <h2 className="mb-2 font-semibold text-ink">Case studies</h2>
            <ul className="space-y-1.5">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="hover:text-ink hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-2 font-semibold text-ink">Elsewhere</h2>
            <ul className="space-y-1.5">
              <li>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                  GitHub
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://vibedeploy.org" target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                  Vibe Deploy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-2 font-semibold text-ink">Get in touch</h2>
            <ul className="space-y-1.5">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-ink hover:underline">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                  Download résumé (PDF)
                </a>
              </li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © {year} {siteConfig.fullName}. All rights reserved.</p>
          <p>Designed and built by hand with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
