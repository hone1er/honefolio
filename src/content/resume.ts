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
          "Built Trails, a product that captures the steps someone takes to complete a task on Ethereum and, with the help of AI, turns them into a web app with its own interface.",
          "Made it possible for anyone to open a trail and follow the same steps through the generated app.",
          "Created the front-end component library, giving the team one shared set of reusable components across the product.",
          "Used Cursor and Claude every day for AI-assisted development on the front end and back end.",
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
          "Worked closely with the client and the designer to improve user flows and drive sign-ups.",
          "Built interactive apps that run inside a Farcaster social feed, known as Frames.",
          "Made the site mobile-first and consistent across browsers, and sped up both the front end and the back end.",
          "Set up user tracking and analytics to guide the next round of changes.",
          "Merged 30 pull requests in the public repo: the landing page, job pages, company sign-up and a salary quiz.",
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
          "Designed and built data visualizations and dashboards with tools such as Chart.js.",
          "Integrated payment gateways, authentication providers and analytics.",
          "Hardened the front end against XSS, CSRF and similar attacks.",
          "Handled complex application state with the Context API and Zustand.",
          "Introduced linting and formatting to keep the codebase consistent.",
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
          "Led the development and architecture of the front end.",
          "Mentored junior developers, reviewed code and ran knowledge-sharing sessions.",
          "Kept pages fast with code splitting, lazy loading, memoization and tree shaking.",
          "Worked with designers and product managers to improve user flows and conversion.",
        ],
      },
      {
        title: "Junior software engineer",
        from: "Feb 2022",
        to: "Jul 2022",
        remote: true,
        points: [
          "Turned Figma designs into responsive, working pages for phone, tablet and desktop.",
          "Tested and debugged the front end across the major browsers.",
          "Managed application-wide state with React context, and took part in regular code reviews.",
        ],
      },
    ],
  },
];

export const contributions = [
  {
    project: "Alchemix",
    text: "Fixed the bug that stopped people depositing wstETH on Arbitrum, plus pages that loaded forever.",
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
      "TypeScript, JavaScript, React, Next.js, Vue, Tailwind CSS, Chakra UI, HTML, CSS and Sass, state management",
  },
  {
    area: "Back end",
    items:
      "Node.js, Express, REST and GraphQL APIs, API design and documentation, databases",
  },
  {
    area: "AI",
    items:
      "Claude and Claude Code, Cursor, local LLMs, AI-assisted development",
  },
  {
    area: "Web3",
    items:
      "Solidity, wagmi, viem, sign-in with Ethereum, ENS, Farcaster Frames",
  },
] as const;
