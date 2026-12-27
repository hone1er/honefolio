import Link from "next/link";

const outsideCode = [
  {
    title: "RC aerobatics",
    text: "Former sponsored demo pilot for Aztech Aeromodels and Twisted Hobbys; built RC aircraft from kits.",
    links: [
      {
        href: "https://youtu.be/kcLqWzNJFXM",
        label: "Watch flight video",
      },
    ],
  },
  {
    title: "Skateboarding",
    text: "Sponsored by 510 Skateboarding and other skate brands over the years.",
    links: [
      {
        href: "https://youtu.be/rSW6JcdTFKI?t=1065",
        label: "Watch my part (starts at 17:45)",
      },
    ],
  },
  {
    title: "Two-stroke mopeds",
    text: "Learned to wrench on and tune vintage two-stroke mopeds, which turned into Pedal Code Army.",
    links: [
      {
        href: "https://youtu.be/DjA00S8HNDw",
        label: "Watch video",
      },
      {
        href: "https://www.instagram.com/pedalcodearmy/",
        label: "Instagram",
      },
    ],
  },
] as const;

export function About() {
  return (
    <section id="about" className="shell py-20 md:py-28">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <h2 className="display text-[min(3rem,13vw)] lg:col-span-5 lg:text-7xl">
          About
        </h2>
        <div className="max-w-[62ch] space-y-5 text-lg lg:col-span-7 lg:text-xl lg:leading-relaxed">
          <p className="heading text-2xl !leading-snug lg:text-[2rem]">
            I taught myself to code, and it&apos;s the latest in a long line of
            jobs: skateboard instructor, go-kart racer,{" "}
            <span className="whitespace-nowrap">semi-professional</span> pilot
            and content creator.
          </p>
          <p>
            Right now I teach coding while I look for my next engineering role.
            My students train their own AI models and build their own video
            games.
          </p>
          <p>
            For a few years my work was mostly web3. I&apos;m still interested
            in it, and I&apos;ve been a member of Developer DAO since 2021, but
            it&apos;s no longer my only focus. If you want to poke at something
            on-chain, there&apos;s{" "}
            <Link className="link" href="/web3" prefetch={false}>
              a small demo
            </Link>{" "}
            that signs you in with a wallet and mints my resume as an NFT.
          </p>
          <p>
            Away from the screen it&apos;s skateboarding, mopeds, RC planes, and
            dancing. I live in Oakland.
          </p>
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <h3 className="heading text-3xl lg:text-[2.25rem]">Outside of code</h3>
        <ul className="mt-6 divide-y border-y">
          {outsideCode.map(({ title, text, links }) => (
            <li
              key={title}
              className="grid gap-x-12 gap-y-2 py-4 md:grid-cols-12 md:py-5"
            >
              <h4 className="font-semibold md:col-span-4 lg:col-span-3">
                {title}
              </h4>
              <div className="max-w-[70ch] space-y-2 md:col-span-8 lg:col-span-9">
                <p>{text}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <a className="link" href={href}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
