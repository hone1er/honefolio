# Honefolio

My portfolio, live at [honefolio.vercel.app](https://honefolio.vercel.app).

It's a Next.js site in TypeScript and Tailwind CSS. The wallet demo at `/web3` adds wagmi, viem, Web3Modal and Sign-In with Ethereum through NextAuth.js, and only that page loads them.

## Run it

```bash
npm install
cp .env.example .env
npm run dev
```

Open [localhost:3000](http://localhost:3000). To try the wallet demo, fill in `NEXTAUTH_SECRET` and `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in `.env`.

## Where things are

| What                                                          | Where                                                           |
| ------------------------------------------------------------- | --------------------------------------------------------------- |
| Name, role, availability, contact links                       | `src/content/site.ts`                                           |
| Jobs, open source and skills, for the home page and `/resume` | `src/content/resume.ts`                                         |
| Projects                                                      | `src/components/site/work.tsx`, with a short list in `hero.tsx` |
| Colors                                                        | `src/styles/globals.css`                                        |
| Wallet demo                                                   | `src/app/web3`, `src/components/web3`                           |
| Resume NFT contract                                           | `resumeNFT`                                                     |

`/resume` prints to a two-page PDF.
