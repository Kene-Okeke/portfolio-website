import { Pill } from "@/components/site/Buttons";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-canvas px-5 py-24 text-center">
      <div>
        <p className="type-eyebrow text-ink-secondary">404</p>
        <h1 className="type-display mt-2 text-ink">This page didn&apos;t ship.</h1>
        <p className="type-lead mx-auto mt-4 max-w-[26em] text-ink-secondary">
          The page you&apos;re looking for doesn&apos;t exist. The work does, though.
        </p>
        <div className="mt-8">
          <Pill href="/#work" size="lg">
            See the work
          </Pill>
        </div>
      </div>
    </section>
  );
}
