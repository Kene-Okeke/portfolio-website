import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { Work } from "@/components/home/Work";
import { Experience } from "@/components/home/Experience";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <Highlights />
      <Work />
      <Experience />
      <About />
      <Contact />
    </>
  );
}
