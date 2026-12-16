import type { Metadata } from "next";
import { VibeDeployCaseStudy } from "@/components/projects/VibeDeployCaseStudy";

const title = "Vibe Deploy";
const description = "A one-click deployment platform for apps built with AI: upload a ZIP, get a live URL at name.vibedeploy.org.";

export const metadata: Metadata = {
  title: `${title} — Case Study`,
  description,
  openGraph: { title: `${title} — Case Study | Kene Okeke`, description },
};

export default function Page() {
  return <VibeDeployCaseStudy />;
}
