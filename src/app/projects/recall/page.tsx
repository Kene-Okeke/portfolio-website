import type { Metadata } from "next";
import { RecallCaseStudy } from "@/components/projects/RecallCaseStudy";

const title = "Recall";
const description = "A spaced-repetition study app with a React frontend and a Laravel API, scheduling reviews with the SM-2 algorithm.";

export const metadata: Metadata = {
  title: `${title} — Case Study`,
  description,
  openGraph: { title: `${title} — Case Study | Kene Okeke`, description },
};

export default function Page() {
  return <RecallCaseStudy />;
}
