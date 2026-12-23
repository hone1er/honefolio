export const site = {
  name: "Joe Villavicencio",
  role: "Full-stack product engineer",
  url: "https://honefolio.vercel.app",
  location: "Oakland, California",
  availability:
    "a full-time role, on-site or hybrid in the Bay Area, or remote",
  email: "josephmvillavicencio@gmail.com",
  github: "https://github.com/hone1er",
  linkedin: "https://www.linkedin.com/in/joe-villavicencio-523a6b179/",
  x: "https://x.com/hone1er",
  source: "https://github.com/hone1er/honefolio",
} as const;

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Full-stack product engineer role")}`;
