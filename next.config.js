/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

/** @type {import("next").NextConfig} */
const config = {
  // Pages from the previous version of the site, now sections of the home page.
  async redirects() {
    return [
      { source: "/freelance", destination: "/#work", permanent: true },
      { source: "/personal-projects", destination: "/#work", permanent: true },
      { source: "/open-source", destination: "/#open-source", permanent: true },
      {
        source: "/individual-contributions",
        destination: "/#experience",
        permanent: true,
      },
    ];
  },
};

export default config;
