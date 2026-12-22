import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PrintButton } from "~/components/site/printButton";
import { contributions, employers, skills } from "~/content/resume";
import { site } from "~/content/site";
import { cn } from "~/lib/utils";

export const metadata: Metadata = {
  // Browsers use the title as the file name when someone saves the PDF.
  title: { absolute: `${site.name} resume` },
  description:
    "Resume of Joe Villavicencio, full-stack product engineer in Oakland, California.",
};

const contact = [
  { href: `mailto:${site.email}`, label: site.email },
  { href: site.linkedin, label: "linkedin.com/in/joe-villavicencio-523a6b179" },
  { href: site.github, label: "github.com/hone1er" },
  { href: site.url, label: "honefolio.vercel.app" },
];

const projects = [
  {
    title: "Pedal Code Army",
    href: "https://www.pedalcodearmy.com",
    text: "A shop for 3D-printed moped parts on Next.js and Shopify, with a three.js part viewer and a browser game that simulates tuning a two-stroke engine.",
  },
  {
    title: "OrbitScan",
    href: "https://github.com/hone1er/orbitscan-studio",
    text: "Open-source iPhone app and desktop studio that turn photos into true-to-size 3D scans and editable CAD. 45 GitHub stars in its first week.",
  },
  {
    title: "Jarvis for Home Assistant",
    href: "https://github.com/hone1er/ha-automation-advisor",
    text: "Open-source integration that suggests and fixes home automations with AI, and tests each one against the home's own history first.",
  },
  {
    title: "Lens Transfer",
    href: "https://github.com/hone1er/lens-transfer",
    text: "A UI for transferring Lens Protocol profile and handle NFTs, and for managing followers and blocked accounts.",
  },
];

const jobs = employers.flatMap(({ company, roles }) =>
  roles.map((role) => ({ company, ...role })),
);

function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grid gap-x-12 gap-y-4 border-t border-foreground pt-5 lg:grid-cols-12 print:block print:pt-2",
        className,
      )}
    >
      <h2 className="heading text-2xl lg:col-span-3 print:mb-1.5 print:text-[13pt]">
        {title}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <article className="shell space-y-12 pb-24 pt-10 md:pt-16 print:max-w-none print:space-y-3 print:p-0 print:text-[9.25pt] print:leading-[1.36]">
      <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pb-2">
        <div>
          <h1 className="display text-[10.4vw] sm:text-7xl lg:text-[5.5rem] print:text-[25pt]">
            {site.name}
          </h1>
          <p className="mt-3 text-lg md:text-xl print:mt-1 print:text-[11pt]">
            {site.role} in {site.location}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 print:mt-1 print:gap-x-4">
            {contact.map(({ href, label }) => (
              <li key={href}>
                <a className="link print:no-underline" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="print:hidden">
          <PrintButton />
        </div>
      </header>

      <Section title="Experience">
        <ol className="space-y-9 print:space-y-1.5">
          {jobs.map(({ company, title, from, to, remote, points }) => (
            <li key={company + title} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-bold print:text-[10.5pt]">
                  {title}, {company}
                </h3>
                <p className="text-muted-foreground">
                  {from} to {to}
                  {remote && ", remote"}
                </p>
              </div>
              <ul className="mt-2 max-w-[80ch] list-disc space-y-1.5 pl-5 marker:text-muted-foreground print:mt-0.5 print:max-w-none print:space-y-0 print:pl-4">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Own projects" className="break-inside-avoid">
        <ul className="space-y-4 print:space-y-1">
          {projects.map(({ title, href, text }) => (
            <li
              key={title}
              className="max-w-[80ch] break-inside-avoid print:max-w-none"
            >
              <a className="link font-bold print:no-underline" href={href}>
                {title}
              </a>
              <span className="block print:inline print:before:content-['._']">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Open source" className="break-inside-avoid">
        <ul className="space-y-4 print:space-y-1">
          {contributions.map(({ project, text, href }) => (
            <li
              key={project}
              className="max-w-[80ch] break-inside-avoid print:max-w-none"
            >
              <a className="link font-bold print:no-underline" href={href}>
                {project}
              </a>
              <span className="block print:inline print:before:content-['._']">
                {text}
                {project === "Alchemix" &&
                  " Deposits to that vault grew 30% within a week."}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills" className="break-inside-avoid">
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[7rem_minmax(0,1fr)] print:grid-cols-[4.5rem_minmax(0,1fr)] print:gap-y-0.5">
          {skills.map(({ area, items }) => (
            <div key={area} className="contents">
              <dt className="font-bold">{area}</dt>
              <dd className="mb-2 sm:mb-0">{items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Awards and courses" className="break-inside-avoid">
        <ul className="space-y-1.5 print:space-y-0">
          <li>Winner, Base Onchain Summer Buildathon, Coinbase, 2024</li>
          <li>Solidity 101, Cyfrin Updraft, 2024</li>
          <li>Member of Developer DAO since 2021</li>
        </ul>
      </Section>
    </article>
  );
}
