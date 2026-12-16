import type { Metadata } from "next";
import { VibeAgentCaseStudy } from "@/components/projects/VibeAgentCaseStudy";

const title = "Vibe Agent";
const description = "How the open-source engine behind Vibe Deploy turns a ZIP into a verified container: typed build plans, a guarded LLM fallback and a self-healing build loop.";

export const metadata: Metadata = {
  title: `${title} — Case Study`,
  description,
  openGraph: { title: `${title} — Case Study | Kene Okeke`, description },
};

export default function Page() {
  return <VibeAgentCaseStudy />;
}
