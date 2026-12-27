import { ArrowDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { mailto, site } from "~/content/site";

/** Jumps to the projects in the Work section, so the ids must match the ones there. */
const projects = [
  {
    id: "pedal-code-army",
    name: "Pedal Code Army",
    text: "My shop for 3D-printed moped parts, plus a web game.",
  },
  {
    id: "trails",
    name: "Trails",
    text: "At Herd: turns Ethereum tasks into apps anyone can run.",
  },
  {
    id: "interested",
    name: "Interested.fyi",
    text: "A web3 job board, built for a client.",
  },
  {
    id: "orbitscan",
    name: "OrbitScan",
    text: "Turns iPhone photos into true-to-size models and CAD.",
  },
  {
    id: "jarvis",
    name: "Jarvis",
    text: "Suggests smart-home automations and tests them first.",
  },
  {
    id: "honebot",
    name: "Honebot",
    text: "A robot that will follow a skater and film them.",
  },
];

export function Hero() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="shell pb-14 pt-4 md:pb-20 md:pt-10">
        <h1 className="display text-[13.2vw] sm:text-[11vw] lg:whitespace-nowrap lg:text-[min(5.65vw,5.1rem)]">
          {site.role}
        </h1>
        <div className="mt-8 grid gap-x-12 gap-y-12 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="heading max-w-[24em] text-2xl lg:text-[1.75rem]">
              I&apos;m Joe Villavicencio. I build web products end to end,
              mostly in TypeScript and React, alongside Python, AI, and hardware
              projects.
            </p>
            <p className="mt-4 max-w-[42ch] text-lg">
              I&apos;m looking for {site.availability}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="ink">
                <a href={mailto}>Email me</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/resume">See my resume</Link>
              </Button>
            </div>
          </div>
          <ul className="divide-y divide-foreground/30 border-y border-foreground/30 lg:col-span-7">
            {projects.map(({ id, name, text }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="-mx-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 px-3 py-3.5 transition-colors hover:bg-foreground hover:text-primary md:grid-cols-[12.5rem_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-[12.5rem_minmax(0,1fr)_auto]"
                >
                  <span className="heading text-xl">{name}</span>
                  <span className="row-start-2 text-base md:row-start-auto lg:row-start-2 xl:row-start-auto">
                    {text}
                  </span>
                  <ArrowDownIcon
                    aria-hidden
                    className="col-start-2 row-start-1 h-5 w-5 self-center md:col-start-auto md:row-start-auto lg:col-start-2 lg:row-start-1 xl:col-start-auto xl:row-start-auto"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
