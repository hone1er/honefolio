import Link from "next/link";
import { contributions, employers } from "~/content/resume";

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-foreground py-20 text-background [--ring:var(--primary)] selection:bg-primary selection:text-primary-foreground md:py-28"
    >
      <div className="shell">
        <h2 className="display text-[min(3rem,13vw)] lg:text-7xl">
          Experience
        </h2>
        <ol className="mt-10 divide-y divide-background/20 border-y border-background/20 md:mt-14">
          {employers.map(({ company, href, roles, summary }) => (
            <li
              key={company}
              className="grid gap-x-12 gap-y-1 py-6 md:grid-cols-12 md:py-8"
            >
              <div className="md:col-span-5 lg:col-span-4">
                <h3 className="heading text-2xl">
                  {href ? (
                    <a className="link hover:decoration-background" href={href}>
                      {company}
                    </a>
                  ) : (
                    company
                  )}
                </h3>
                {roles.map(({ title, from, to }) => (
                  <div key={title} className="mt-1.5">
                    <p>{title}</p>
                    <p className="text-background/70">
                      {from} to {to}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-2 max-w-[62ch] md:col-span-7 md:mt-0.5 lg:col-span-8 lg:text-lg">
                {summary}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 font-semibold">
          <Link className="link hover:decoration-background" href="/resume">
            Read or print the full resume
          </Link>
        </p>

        <h3
          id="open-source"
          className="heading mt-20 text-3xl md:mt-28 lg:text-[2.25rem]"
        >
          Merged into other people&apos;s repos
        </h3>
        <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {contributions.map(({ project, text, href, link }) => (
            <li key={project}>
              <h4 className="font-semibold">{project}</h4>
              <p className="mt-1 max-w-[52ch] text-background/80">{text}</p>
              <p className="mt-2">
                <a className="link hover:decoration-background" href={href}>
                  {link}
                  <span className="sr-only"> in {project}</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
