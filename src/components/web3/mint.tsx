"use client";

import Image from "next/image";
import { useEffect } from "react";
import { baseSepolia } from "viem/chains";
import {
  useAccount,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { Button } from "~/components/ui/button";
import { useToast } from "~/components/ui/use-toast";
import { transactionUrl } from "~/constants/scanners";
import { ConnectButton } from "./connectButton";

const resumeNft = {
  address: "0x133dadddc938a30b47ffada424d79001f97813e0",
  chainId: baseSepolia.id,
  abi: [
    {
      type: "function",
      name: "safeMint",
      stateMutability: "nonpayable",
      inputs: [
        { name: "to", type: "address" },
        { name: "uri", type: "string" },
      ],
      outputs: [],
    },
    {
      type: "function",
      name: "balanceOf",
      stateMutability: "view",
      inputs: [{ name: "owner", type: "address" }],
      outputs: [{ name: "", type: "uint256" }],
    },
  ],
} as const;

const TOKEN_URI = "QmZTCdyUwaGnEKYpobxLv3jyi1EUaVfj2MBrtnEuhZrQW3";

export function Mint() {
  const { address, chainId } = useAccount();
  const { switchChainAsync } = useSwitchChain();
  const { writeContractAsync, data: hash, isPending } = useWriteContract();
  const { toast } = useToast();
  const { data: balance, refetch } = useReadContract({
    ...resumeNft,
    functionName: "balanceOf",
    args: address && [address],
    query: { enabled: !!address },
  });
  const { isLoading: isMining, isSuccess: isMined } =
    useWaitForTransactionReceipt({ hash, chainId: baseSepolia.id });

  useEffect(() => {
    if (isMined) void refetch();
  }, [isMined, refetch]);

  const handleMint = async () => {
    if (!address) return;
    try {
      if (chainId !== baseSepolia.id) {
        await switchChainAsync({ chainId: baseSepolia.id });
      }
      await writeContractAsync({
        ...resumeNft,
        functionName: "safeMint",
        args: [address, TOKEN_URI],
      });
    } catch (error) {
      toast({
        title: "Nothing was minted",
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const owned = Number(balance ?? 0);

  return (
    <div className="grid items-center gap-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
      <Image
        src="/images/resume.png"
        alt="The first page of my 2024 resume"
        width={1088}
        height={1226}
        sizes="9rem"
        className="w-36 rounded border"
      />
      <div>
        <h3 className="heading text-xl">Joe&apos;s 2024 resume</h3>
        <p className="mt-2" aria-live="polite">
          {isMining
            ? "Minting. This takes a few seconds."
            : owned > 0
              ? `You own ${owned === 1 ? "one copy" : `${owned} copies`}.`
              : "Free to mint on Base Sepolia, a test network."}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {address ? (
            <Button onClick={handleMint} disabled={isPending || isMining}>
              {isPending ? "Check your wallet" : "Mint a copy"}
            </Button>
          ) : (
            <ConnectButton variant="outline" />
          )}
          {hash && (
            <a
              className="link font-semibold"
              href={transactionUrl(baseSepolia.id, hash)}
            >
              View the transaction
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
