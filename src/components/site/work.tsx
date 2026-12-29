import Image from "next/image";
import type { ReactNode } from "react";
import { TrailsDiagram } from "./trailsDiagram";

type ProjectTextProps = {
  title: string;
  note: string;
  children: ReactNode;
  stack?: string;
  links: { href: string; label: string }[];
  className?: string;
};

function ProjectText({
  title,
  note,
  children,
  stack,
  links,
  className,
}: ProjectTextProps) {
  return (
    <div className={className}>
      <h3 className="heading text-3xl lg:text-[2.25rem]">{title}</h3>
      <p className="mt-1 text-muted-foreground">{note}</p>
      <div className="mt-4 max-w-[60ch] space-y-3">{children}</div>
      {stack && (
        <p className="mt-4 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
          Built with {stack}.
        </p>
      )}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a className="link" href={href}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const more = [
  {
    title: "hone-web3-ui",
    href: "https://www.npmjs.com/package/hone-web3-ui",
    text: "Published npm package of drop-in Ethereum React components built with wagmi, viem and shadcn/ui: tipping, payments, token gating, ENS/SIWE identity, approvals, vaults and governance.",
  },
  {
    title: "MopedGame",
    href: "https://github.com/hone1er/mopedgame",
    text: "Ride and wrench on two-stroke mopeds around the Bay Area. Unity and C#, with every model generated in Blender by script.",
  },
  {
    title: "Skateboard Bible",
    href: "https://www.amazon.com/Hone-Thrasher-video/dp/B07RLBPR8F",
    text: "An Alexa skill that finds and plays the newest Thrasher Magazine videos. Live on Amazon.",
  },
  {
    title: "Plant monitor",
    href: "https://github.com/hone1er/plant-monitor",
    text: "Garden sensors on an ESP32 report to a Raspberry Pi, which serves the readings as a React dashboard.",
  },
  {
    title: "Crony Creative",
    href: "https://www.cronycreative.com/",
    text: "Custom animations and mobile fixes for a Brooklyn creative agency's website. Client work.",
  },
  {
    title: "SkateXP",
    href: "https://github.com/hone1er/skatexpsite",
    text: "A Django site for a Bay Area skateboarding non-profit, with a blog, program sign-ups and Stripe donations.",
  },
  {
    title: "Lens Transfer",
    href: "https://github.com/hone1er/lens-transfer",
    text: "Tools for moving Lens Protocol profiles between wallets and managing who can post from them.",
  },
];

export function Work() {
  return (
    <section id="work" className="shell py-20 md:py-28">
      <h2 className="display text-[min(3rem,13vw)] lg:text-7xl">Work</h2>

      <article
        id="trails"
        className="mt-10 grid items-center gap-x-12 gap-y-8 md:mt-14 lg:grid-cols-12"
      >
        <ProjectText
          className="lg:col-span-4"
          title="Trails"
          note="At Herd, 2025"
          links={[{ href: "https://www.herd.eco", label: "Visit Herd" }]}
        >
          <p>
            Trails records the steps someone takes to get a job done on
            Ethereum, then uses AI to turn them into a small web app with its
            own interface. Anyone can open a trail and follow the same steps.
          </p>
          <p>
            I built it as a full-stack engineer at Herd, where I also created
            the component library the team uses across the product.
          </p>
        </ProjectText>
        <div className="lg:col-span-8">
          <TrailsDiagram />
        </div>
      </article>

      <article
        id="interested"
        className="mt-24 grid items-center gap-x-12 gap-y-6 md:mt-36 lg:grid-cols-12"
      >
        <Image
          src="/work/interested.webp"
          alt="The Interested.fyi home page. It says: find a crypto job that interests you"
          width={1600}
          height={978}
          sizes="(min-width: 1408px) 53rem, (min-width: 1024px) 64vw, 100vw"
          className="w-full rounded-lg lg:col-span-8"
        />
        <ProjectText
          className="lg:col-span-4"
          title="Interested.fyi"
          note="Client work, live now"
          stack="Next.js, TypeScript, Supabase, Privy and PostHog"
          links={[
            { href: "https://www.interested.fyi", label: "Visit the site" },
            {
              href: "https://github.com/interested-fyi/v4",
              label: "Read the code",
            },
          ]}
        >
          <p>
            A job board for web3. It lists openings across companies, and people
            looking for work can link their accounts to build a profile.
          </p>
          <p>
            I worked directly with the client and the designer. About two thirds
            of the commits in the public repo are mine, covering the landing
            page, job and company pages, profiles, and Frames that show a job
            inside a Farcaster feed.
          </p>
        </ProjectText>
      </article>

      <article id="pedal-code-army" className="mt-24 md:mt-36">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7174fr)]">
          <Image
            src="/work/ran-when-parked.webp"
            alt="Ran When Parked: a yellow moped on a work stand, with controls for jet size, needle position and idle"
            width={2000}
            height={1250}
            sizes="(min-width: 1408px) 57rem, 67vw"
            className="hidden w-full rounded-lg md:block"
          />
          <Image
            src="/work/ran-when-parked-phone.webp"
            alt="Ran When Parked: a yellow moped on a work stand, with a marker on each part you can check"
            width={1200}
            height={750}
            sizes="100vw"
            className="w-full rounded-lg md:hidden"
          />
          <Image
            src="/work/pedal-code-army.webp"
            alt="A shop listing for a 3D-printed Puch Magnum side cover, shown as a 3D model you can turn"
            width={1000}
            height={1394}
            sizes="(min-width: 1408px) 26rem, (min-width: 768px) 30vw, 100vw"
            className="w-full rounded-lg"
          />
        </div>
        <ProjectText
          className="mt-8 grid-cols-12 gap-x-12 lg:grid [&>*]:col-span-7 [&>*]:col-start-6 [&>h3]:col-span-5 [&>h3]:col-start-1 [&>h3]:row-span-4 [&>p:first-of-type]:mt-0"
          title="Pedal Code Army"
          note="My own shop, live now"
          stack="Next.js, TypeScript, Shopify, three.js and Postgres"
          links={[
            {
              href: "https://www.pedalcodearmy.com/shop",
              label: "Visit the shop",
            },
            {
              href: "https://www.pedalcodearmy.com/game",
              label: "Play the game",
            },
            {
              href: "https://github.com/hone1er/pedalcodearmy",
              label: "Read the code",
            },
          ]}
        >
          <p>
            A shop for 3D-printed moped parts, with checkout by Shopify. You can
            turn a part around in the listing before you buy it, or place it in
            front of you in AR on an iPhone.
          </p>
          <p>
            There&apos;s a game in the garage, too. In Ran When Parked you tune
            a two-stroke moped and try not to seize the engine. It simulates
            fuel mixture, heat and detonation, and makes the engine noise in
            your browser as you ride.
          </p>
        </ProjectText>
      </article>

      <article id="orbitscan" className="mt-24 md:mt-36">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.7778fr)_minmax(0,1.2fr)]">
          <video
            src="/work/derbi-cad-vs-original.mp4"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="360-degree comparison of a Derbi moped engine cover scanned on OrbitScan XL versus the reconstructed parametric CAD, including active-vision MCP close-ups"
            className="w-full rounded-lg bg-foreground"
          />
          <Image
            src="/work/orbitscan.webp"
            alt="A printed scanning rig: an arm holds an iPhone over a turntable"
            width={1440}
            height={1200}
            sizes="(min-width: 1408px) 34rem, (min-width: 768px) 40vw, 100vw"
            className="w-full rounded-lg"
          />
        </div>
        <ProjectText
          className="mt-8 grid-cols-12 gap-x-12 lg:grid [&>*]:col-span-7 [&>*]:col-start-6 [&>h3]:col-span-5 [&>h3]:col-start-1 [&>h3]:row-span-4 [&>p:first-of-type]:mt-0"
          title="OrbitScan"
          note="Open source, in alpha"
          stack="Swift, Python, FastAPI, MCP and ESP32 firmware"
          links={[
            {
              href: "https://github.com/hone1er/orbitscan-studio",
              label: "Studio code",
            },
            {
              href: "https://github.com/hone1er/orbitscan-ios",
              label: "iPhone app code",
            },
          ]}
        >
          <p>
            Photograph an object with an iPhone and get a 3D model in true
            millimeters, then turn that into CAD you can edit. 80+ GitHub stars.
          </p>
          <p>
            An active vision MCP server lets AI agents steer the turntable and
            camera arm, adjust zoom and lighting, shoot close-ups of occluded
            details, and overlay candidate CAD onto real photos to check fit.
          </p>
          <p>
            I also designed printable manual and motorized turntable rigs to
            hold the phone, and built the V1 XL.
          </p>
        </ProjectText>
      </article>

      <article
        id="jarvis"
        className="mt-24 grid items-center gap-x-12 gap-y-6 md:mt-36 lg:grid-cols-12"
      >
        <Image
          src="/work/jarvis.webp"
          alt="Jarvis suggesting a kitchen light automation, with a note that 20 of its 22 replayed actions matched what really happened"
          width={1800}
          height={1052}
          sizes="(min-width: 1408px) 53rem, (min-width: 1024px) 64vw, 100vw"
          className="hidden w-full rounded-lg sm:block lg:col-span-8"
        />
        <Image
          src="/work/jarvis-phone.webp"
          alt="Jarvis suggesting a kitchen light automation, with a note on how it would have done over the last 14 days"
          width={1100}
          height={1057}
          sizes="100vw"
          className="w-full rounded-lg sm:hidden"
        />
        <ProjectText
          className="lg:col-span-4"
          title="Jarvis for Home Assistant"
          note="Open source, shown here with sample data"
          stack="Python, JavaScript, decision models and local or cloud LLMs"
          links={[
            {
              href: "https://github.com/hone1er/ha-automation-advisor",
              label: "Read the code",
            },
          ]}
        >
          <p>
            Jarvis studies how your home is actually used, then uses an LLM to
            write native Home Assistant YAML automations and fix ones that
            misbehave. Before you enable one, it replays the automation against
            your home&apos;s own history to show how often it would have been
            right.
          </p>
          <p>
            For live room control, a fast decision model walks a per-device
            decision tree in one pass&mdash;deciding whether to switch a device
            on, at what level, and when to turn it off&mdash;and learns from
            what you keep or undo.
          </p>
          <p>
            Repeated decisions get handed to the LLM to turn into standard
            automations that run with no AI in the loop. Works with Gemini
            Decisions, local Ollama models, or cloud LLMs.
          </p>
        </ProjectText>
      </article>

      <article
        id="honebot"
        className="mt-24 grid items-center gap-x-12 gap-y-8 md:mt-36 lg:grid-cols-12"
      >
        <div className="grid grid-cols-2 items-end gap-2 rounded-lg bg-card p-4 md:gap-6 md:p-8 lg:order-last lg:col-span-8">
          <Image
            src="/work/honebot-closed.webp"
            alt="The robot: four white wheels, an orange lid and a camera on a mast"
            width={1200}
            height={850}
            sizes="(min-width: 1024px) 27rem, 50vw"
          />
          <Image
            src="/work/honebot-open.webp"
            alt="The same robot opened up, showing the motors, belts and circuit boards inside"
            width={1160}
            height={1110}
            sizes="(min-width: 1024px) 27rem, 50vw"
          />
        </div>
        <ProjectText
          className="lg:col-span-4"
          title="Honebot"
          note="In progress · Private repo · Renders of the design"
          stack="ROS 2, Python, C++, YOLO and a MuJoCo physics simulator"
          links={[]}
        >
          <p>
            A robot that will follow a skater and film them. It tracks by radio
            and camera, and a second processor stops the motors if the main
            computer goes quiet.
          </p>
          <p>
            The software, the simulator and the chassis design are done. Next, I
            have to build it.
          </p>
        </ProjectText>
      </article>

      <div className="mt-24 md:mt-36">
        <h3 className="heading text-3xl lg:text-[2.25rem]">Smaller builds</h3>
        <ul className="mt-6 divide-y border-y">
          {more.map(({ title, href, text }) => (
            <li
              key={title}
              className="grid gap-x-12 gap-y-1 py-4 md:grid-cols-12 md:py-5"
            >
              <a
                href={href}
                className="link justify-self-start font-semibold md:col-span-4 lg:col-span-3"
              >
                {title}
              </a>
              <p className="max-w-[70ch] md:col-span-8 lg:col-span-9">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
