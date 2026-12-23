"use client";

import { useState } from "react";
import { formatEther, isAddress, parseEther } from "viem";
import { mainnet } from "viem/chains";
import { normalize } from "viem/ens";
import {
  useAccount,
  useBalance,
  useEnsAddress,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { useToast } from "~/components/ui/use-toast";
import { transactionUrl } from "~/constants/scanners";
import truncateAddress from "~/utils/truncateAddress";
import { ConnectButton } from "./connectButton";

function toEnsName(value: string) {
  if (!value.includes(".")) return undefined;
  try {
    return normalize(value);
  } catch {
    return undefined;
  }
}

function toWei(value: string) {
  try {
    const wei = parseEther(value);
    return wei > 0n ? wei : undefined;
  } catch {
    return undefined;
  }
}

export function Send() {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const { address, chain } = useAccount();
  const { toast } = useToast();
  const { data: balance } = useBalance({ address, chainId: chain?.id });
  const { data: hash, sendTransactionAsync, isPending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const typed = recipient.trim();
  const ensName = toEnsName(typed);
  const { data: ensAddress, isFetching: isResolving } = useEnsAddress({
    name: ensName,
    chainId: mainnet.id,
    query: { enabled: !!ensName },
  });
  const to = isAddress(typed) ? typed : ensName && ensAddress;
  const value = toWei(amount.trim());

  const recipientHint = ensName
    ? isResolving
      ? "Looking up that name."
      : ensAddress
        ? `Goes to ${truncateAddress(ensAddress, 8)}`
        : "No address is set for that name."
    : typed && !to
      ? "That isn't an address or an ENS name."
      : "An address or an ENS name.";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!to || !value) return;
    try {
      await sendTransactionAsync({ to, value });
    } catch (error) {
      toast({
        title: "Nothing was sent",
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="recipient" className="font-semibold">
          Send to
        </label>
        <Input
          id="recipient"
          className="mt-1.5"
          placeholder="hone1er.eth"
          autoComplete="off"
          spellCheck={false}
          value={recipient}
          onChange={(event) => setRecipient(event.target.value)}
          aria-describedby="recipient-hint"
        />
        <p
          id="recipient-hint"
          aria-live="polite"
          className="mt-1.5 text-[0.9375rem] text-muted-foreground"
        >
          {recipientHint}
        </p>
      </div>
      <div>
        <label htmlFor="amount" className="font-semibold">
          Amount in {chain?.nativeCurrency.symbol ?? "ETH"}
        </label>
        <Input
          id="amount"
          className="mt-1.5"
          placeholder="0.05"
          inputMode="decimal"
          autoComplete="off"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-describedby="amount-hint"
        />
        <p
          id="amount-hint"
          className="mt-1.5 text-[0.9375rem] text-muted-foreground"
        >
          {balance && chain
            ? `You have ${Number(formatEther(balance.value)).toFixed(4)} ${balance.symbol} on ${chain.name}.`
            : "Your balance shows here once you connect."}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {address ? (
          <Button
            type="submit"
            disabled={!to || !value || isPending || isConfirming}
          >
            {isPending
              ? "Check your wallet"
              : isConfirming
                ? "Sending"
                : "Send"}
          </Button>
        ) : (
          <ConnectButton type="button" variant="outline" />
        )}
        {hash && chain && (
          <a
            className="link font-semibold"
            href={transactionUrl(chain.id, hash)}
          >
            {isSuccess ? "Sent. View the transaction" : "View the transaction"}
          </a>
        )}
      </div>
    </form>
  );
}
