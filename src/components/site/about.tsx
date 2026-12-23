import Link from "next/link";

export function About() {
  return (
    <section
      id="about"
      className="shell grid gap-x-12 gap-y-8 py-20 md:py-28 lg:grid-cols-12"
    >
      <h2 className="display text-[min(3rem,13vw)] lg:col-span-5 lg:text-7xl">
        About
      </h2>
      <div className="max-w-[62ch] space-y-5 text-lg lg:col-span-7 lg:text-xl lg:leading-relaxed">
        <p className="heading text-2xl !leading-snug lg:text-[2rem]">
          I taught myself to code, and it&apos;s the latest in a long line of
          jobs: skateboard instructor, go-kart racer,{" "}
          <span className="whitespace-nowrap">semi-professional</span> pilot and
          content creator.
        </p>
        <p>
          Right now I teach coding while I look for my next engineering role. My
          students train their own AI models and build their own video games.
        </p>
        <p>
          For a few years my work was mostly web3. I&apos;m still interested in
          it, and I&apos;ve been a member of Developer DAO since 2021, but
          it&apos;s no longer my only focus. If you want to poke at something
          on-chain, there&apos;s{" "}
          <Link className="link" href="/web3" prefetch={false}>
            a small demo
          </Link>{" "}
          that signs you in with a wallet and mints my resume as an NFT.
        </p>
        <p>
          Away from the screen it&apos;s skateboarding, mopeds and dancing. I
          live in Oakland.
        </p>
      </div>
    </section>
  );
}
