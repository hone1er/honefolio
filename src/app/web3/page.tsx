import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "~/components/ui/toaster";
import { ConnectButton } from "~/components/web3/connectButton";
import { Mint } from "~/components/web3/mint";
import { Send } from "~/components/web3/send";
import { SignIn } from "~/components/web3/signIn";
import { Web3Provider } from "~/context/web3";

export const metadata: Metadata = {
  title: "Web3 demo",
  description:
    "A small wallet demo by Joe Villavicencio: sign in with Ethereum, mint an NFT on a test network and send ETH to an ENS name.",
};

function Demo({
  title,
  text,
  children,
}: {
  title: string;
  text: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-x-12 gap-y-6 border-t py-12 md:py-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="heading text-3xl lg:text-[2.25rem]">{title}</h2>
        <div className="mt-4 max-w-[52ch] space-y-3">{text}</div>
      </div>
      <div className="rounded-lg bg-card p-6 md:p-8 lg:col-span-7">
        {children}
      </div>
    </section>
  );
}

export default function Web3Page() {
  return (
    <div className="shell pb-12 pt-10 md:pt-16">
      <h1 className="display text-[13.2vw] sm:text-7xl lg:text-8xl">
        Web3 demo
      </h1>
      <p className="mt-6 max-w-[56ch] text-lg md:text-xl">
        Three things I&apos;ve built for wallets, small enough to try in a
        minute. You&apos;ll need a wallet; the connect button can make you a
        free one.
      </p>
      <Web3Provider>
        <div className="mb-16 mt-8">
          <ConnectButton size="lg" />
        </div>

        <Demo
          title="Sign in with Ethereum"
          text={
            <>
              <p>
                Your wallet signs a short message, and the server checks the
                signature before it unlocks anything. No password, no gas.
              </p>
              <p className="text-muted-foreground">
                Built with{" "}
                <a className="link" href="https://login.xyz/">
                  Sign-In with Ethereum
                </a>
                ,{" "}
                <a className="link" href="https://next-auth.js.org/">
                  NextAuth.js
                </a>{" "}
                and{" "}
                <a className="link" href="https://wagmi.sh/">
                  wagmi
                </a>
                .
              </p>
            </>
          }
        >
          <SignIn />
        </Demo>

        <Demo
          title="Mint my resume"
          text={
            <>
              <p>
                An NFT contract I wrote and deployed to a test network. Each
                copy you mint is my 2024 resume, stored on IPFS.
              </p>
              <p className="text-muted-foreground">
                Built with{" "}
                <a className="link" href="https://soliditylang.org/">
                  Solidity
                </a>{" "}
                and{" "}
                <a className="link" href="https://www.openzeppelin.com/">
                  OpenZeppelin
                </a>
                .{" "}
                <a
                  className="link"
                  href="https://sepolia.basescan.org/address/0x133dadddc938a30b47ffada424d79001f97813e0"
                >
                  See the contract
                </a>
                .
              </p>
            </>
          }
        >
          <Mint />
        </Demo>

        <Demo
          title="Send ETH to a name"
          text={
            <p>
              Type an ENS name instead of a long address, and the form looks up
              where the money goes before you send it. It uses whichever network
              your wallet is on, so on a main network this is real money.
            </p>
          }
        >
          <Send />
        </Demo>
      </Web3Provider>
      <Toaster />
    </div>
  );
}
