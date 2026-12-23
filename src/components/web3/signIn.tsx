"use client";

import { useQuery } from "@tanstack/react-query";
import { signIn, signOut, useSession } from "next-auth/react";
import { useEffect } from "react";
import { SiweMessage } from "siwe";
import { useAccount, useSignMessage } from "wagmi";
import { Button } from "~/components/ui/button";
import { useToast } from "~/components/ui/use-toast";
import { ConnectButton } from "./connectButton";

async function fetchNonce() {
  const response = await fetch("/api/nonce");
  if (!response.ok) throw new Error("The server didn't return a nonce.");
  const { nonce } = (await response.json()) as { nonce: string };
  return nonce;
}

async function fetchProtectedContent() {
  const response = await fetch("/api/protected");
  if (!response.ok) throw new Error("The protected content didn't load.");
  return (await response.json()) as { title?: string; content: string };
}

export function SignIn() {
  const { address, chainId } = useAccount();
  const { data: session, status } = useSession();
  const { signMessageAsync, isPending } = useSignMessage();
  const { toast } = useToast();
  const signedIn = status === "authenticated";

  const { data: secret, isError } = useQuery({
    queryKey: ["protected", session?.user.id],
    queryFn: fetchProtectedContent,
    enabled: signedIn,
  });

  // A session belongs to one wallet, so switching accounts ends it.
  useEffect(() => {
    if (session && address && session.user.id !== address) {
      void signOut({ redirect: false });
    }
  }, [session, address]);

  const handleSignIn = async () => {
    if (!address) return;
    try {
      const message = new SiweMessage({
        domain: window.location.host,
        address,
        chainId,
        uri: window.location.origin,
        version: "1",
        statement: "Sign in to the wallet demo on Honefolio.",
        nonce: await fetchNonce(),
      });
      const signature = await signMessageAsync({
        message: message.prepareMessage(),
      });
      const result = await signIn("credentials", {
        message: JSON.stringify(message),
        signature,
        redirect: false,
      });
      if (!result?.ok) throw new Error("The server rejected the signature.");
    } catch (error) {
      toast({
        title: "You're not signed in",
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  return (
    <>
      <div aria-live="polite">
        <h3 className="heading text-xl">
          {signedIn ? secret?.title ?? "Signed in" : "Locked"}
        </h3>
        <p className="mt-2">
          {!signedIn
            ? "There's a message here for people who sign in."
            : isError
              ? "The message didn't load. Reload the page to try again."
              : secret?.content ?? "Loading the message."}
        </p>
      </div>
      <div className="mt-6">
        {signedIn ? (
          <Button
            variant="outline"
            onClick={() => void signOut({ redirect: false })}
          >
            Sign out
          </Button>
        ) : address ? (
          <Button onClick={handleSignIn} disabled={isPending}>
            {isPending ? "Check your wallet" : "Sign in with Ethereum"}
          </Button>
        ) : (
          <ConnectButton variant="outline" />
        )}
      </div>
    </>
  );
}
