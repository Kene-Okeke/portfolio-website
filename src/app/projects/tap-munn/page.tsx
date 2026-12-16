import type { Metadata } from "next";
import { TapMunnCaseStudy } from "@/components/projects/TapMunnCaseStudy";

const title = "Tap Mun'n";
const description = "A real-time tap-to-earn web game with Socket.IO team play, a token economy and atomic transfers on PostgreSQL.";

export const metadata: Metadata = {
  title: `${title} — Case Study`,
  description,
  openGraph: { title: `${title} — Case Study | Kene Okeke`, description },
};

export default function Page() {
  return <TapMunnCaseStudy />;
}
