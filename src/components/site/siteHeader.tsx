import Link from "next/link";
import { Button } from "~/components/ui/button";
import { mailto, site } from "~/content/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export function SiteHeader() {
  return (
    <header className="bg-primary text-primary-foreground print:hidden">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 md:py-6">
        <Link href="/" className="heading py-1 text-lg md:text-xl">
          {site.name}
        </Link>
        <nav
          aria-label="Main"
          className="order-last w-full md:order-none md:ml-auto md:w-auto"
        >
          <ul className="-mx-1.5 flex justify-between sm:justify-start sm:gap-4 md:gap-3">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block px-1.5 py-2 font-medium decoration-2 underline-offset-[6px] hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild variant="ink" className="max-[359px]:hidden">
          <a href={mailto}>Email me</a>
        </Button>
      </div>
    </header>
  );
}
