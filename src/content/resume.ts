/** Work history, shared by the home page (`summary`) and the resume page (`points`). Newest first. */
export type Employer = {
  company: string;
  href?: string;
  summary: string;
  roles: {
    title: string;
    from: string;
    to: string;
    remote?: boolean;
    points: string[];
  }[];
};

export const employers: Employer[] = [
  {
    company: "Code Campus",
    summary:
      "I teach an intro to AI, where students train their own models and use them in Scratch, and a class on making video games.",
    roles: [
      {
        title: "Coding instructor",
        from: "Aug 2026",
        to: "now",
        points: [
          "Teach Intro to AI: students train their own models with Google's Teachable Machine and use them in their own Scratch projects.",
          "Teach video game development, guiding students through designing and building their own games in Scratch.",
        ],
      },
    ],
  },
  {
    company: "Herd",
    href: "https://www.herd.eco",
    summary:
      "Created the front-end component library, and built Trails, which turns the steps of an Ethereum task into a web app anyone can run.",
    roles: [
      {
        title: "Full-stack software engineer",
        from: "Mar 2025",
        to: "Oct 2025",
        points: [
          "Built Trails, a product that captures the steps of an Ethereum task and uses AI to turn them into a standalone web app anyone can open and run.",
          "Created the shared front-end component library used across the product.",
        ],
      },
    ],
  },
  {
    company: "Interested.fyi",
    href: "https://interested.fyi",
    summary:
      "A web3 hiring site. Worked directly with the client and the designer on user flows and sign-ups, and built apps that run inside a Farcaster feed.",
    roles: [
      {
        title: "Full-stack software engineer",
        from: "Jul 2024",
        to: "Feb 2025",
        remote: true,
        points: [
          "Authored roughly two-thirds of the commits in the public repo, shipping the landing page, job and company pages, sign-up flows, and a salary quiz.",
          "Worked directly with the client and designer to refine user flows and drive sign-ups.",
          "Built interactive Farcaster Frames that render live job listings inside social feeds.",
          "Built mobile-first, cross-browser pages, improved front-end and back-end performance, and set up PostHog analytics to guide iteration.",
        ],
      },
    ],
  },
  {
    company: "Drippi",
    summary:
      "A platform where influencers manage their money and connect with brands. Built the dashboards, and integrated payments, sign-in and analytics.",
    roles: [
      {
        title: "Senior software engineer",
        from: "Jul 2023",
        to: "May 2024",
        remote: true,
        points: [
          "Designed and built financial dashboards and data visualizations with Chart.js.",
          "Integrated payment gateways, authentication providers, and analytics.",
          "Hardened the front end against XSS, CSRF, and related web vulnerabilities.",
          "Managed complex application state with React Context and Zustand.",
        ],
      },
    ],
  },
  {
    company: "Twali",
    summary:
      "A freelance marketplace on Ethereum. Joined as a junior, was promoted to senior within six months, then led the front-end architecture and mentored junior developers.",
    roles: [
      {
        title: "Senior software engineer",
        from: "Jul 2022",
        to: "Jul 2023",
        points: [
          "Promoted from junior to senior within six months to lead front-end architecture and development.",
          "Mentored junior developers, reviewed code, and ran knowledge-sharing sessions.",
          "Improved page performance with code splitting, lazy loading, memoization, and tree shaking.",
          "Partnered with designers and product managers to improve user flows and conversion.",
        ],
      },
      {
        title: "Junior software engineer",
        from: "Feb 2022",
        to: "Jul 2022",
        remote: true,
        points: [
          "Translated Figma designs into responsive pages for phone, tablet, and desktop.",
          "Managed application-wide state with React Context and contributed through regular code reviews.",
        ],
      },
    ],
  },
];

export const contributions = [
  {
    project: "Alchemix",
    text: "Fixed the bug that stopped people depositing wstETH on Arbitrum, plus pages that loaded forever. Deposits to that vault grew 30% within a week.",
    href: "https://github.com/alchemix-finance/alchemix-v2-frontend/pull/568",
    link: "See the fix",
  },
  {
    project: "Nexth",
    text: "Added an address field that understands ENS names, and a token amount field, to an Ethereum starter kit.",
    href: "https://github.com/wslyvh/nexth/pulls?q=is%3Apr+is%3Amerged+author%3Ahone1er",
    link: "See the pull requests",
  },
  {
    project: "Developer DAO web3-ui",
    text: "Added token gating and ENS lookups to a React component library.",
    href: "https://github.com/Developer-DAO/web3-ui/pulls?q=is%3Apr+is%3Amerged+author%3Ahone1er",
    link: "See the pull requests",
  },
] as const;

export const skills = [
  {
    area: "Front end",
    items:
      "TypeScript, JavaScript, React, Next.js, Vue, Tailwind CSS, Chakra UI, three.js, Zustand, HTML, CSS, Sass",
  },
  {
    area: "Back end",
    items:
      "Node.js, Express, Python, FastAPI, PostgreSQL, Supabase, Shopify, REST and GraphQL APIs",
  },
  {
    area: "AI & systems",
    items:
      "MCP, Claude, Claude Code, Cursor, local LLMs, Swift, C++, ROS 2, ESP32",
  },
  {
    area: "Web3",
    items:
      "Solidity, wagmi, viem, Sign-In with Ethereum, ENS, Farcaster Frames",
  },
] as const;
