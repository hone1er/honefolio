import Link from "next/link";
import { Button } from "~/components/ui/button";

export default function NotFound() {
  return (
    <section className="shell py-14 md:py-24">
      <h1 className="display text-[13.2vw] sm:text-7xl lg:text-8xl">
        Page not found
      </h1>
      <p className="mt-6 max-w-[44ch] text-lg md:text-xl">
        There&apos;s nothing at this address. It may have moved when I rebuilt
        the site.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Go to the home page</Link>
      </Button>
    </section>
  );
}
