import { About } from "~/components/site/about";
import { Experience } from "~/components/site/experience";
import { Hero } from "~/components/site/hero";
import { Work } from "~/components/site/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <About />
    </>
  );
}
