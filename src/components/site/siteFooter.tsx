import Link from "next/link";
import { mailto, site } from "~/content/site";

const elsewhere = [
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.github, label: "GitHub" },
  { href: site.x, label: "X" },
  { href: "/resume", label: "Resume" },
  { href: "/web3", label: "Web3 demo" },
];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-primary text-primary-foreground print:hidden"
    >
      <div className="shell pb-10 pt-16 md:pt-24">
        <h2 className="display text-[13.2vw] sm:text-[11vw] lg:whitespace-nowrap lg:text-[min(5.88vw,5.3rem)]">
          Hiring a product engineer?
        </h2>
        <div className="mt-8 grid items-baseline gap-x-12 gap-y-8 md:mt-12 lg:grid-cols-12">
          <p className="max-w-[40ch] text-lg md:text-xl lg:col-span-5">
            I&apos;m looking for {site.availability}. Email is the best way to
            reach me.
          </p>
          <a
            href={mailto}
            className="heading justify-self-start text-[clamp(0.9rem,4.7vw,2.5rem)] underline decoration-2 underline-offset-[6px] hover:decoration-4 lg:col-span-7 lg:text-[min(2.7vw,2.35rem)]"
          >
            {site.email}
          </a>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-foreground/25 pt-6 md:mt-28 md:flex-row">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {elsewhere.map(({ href, label }) => (
              <li key={href}>
                {/* Prefetching would load the wallet code from /web3 on every page. */}
                <Link
                  href={href}
                  prefetch={false}
                  className="block py-1 font-medium underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="py-1">
            © {new Date().getFullYear()} {site.name}.{" "}
            <a
              href={site.source}
              className="underline underline-offset-4 hover:no-underline"
            >
              Source code
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
