"use client";

import { useWeb3Modal } from "@web3modal/wagmi/react";
import { mainnet } from "viem/chains";
import { useAccount, useEnsName } from "wagmi";
import { Button, type ButtonProps } from "~/components/ui/button";
import truncateAddress from "~/utils/truncateAddress";

export function ConnectButton(props: ButtonProps) {
  const { open } = useWeb3Modal();
  const { address, isConnecting } = useAccount();
  const { data: ensName } = useEnsName({ address, chainId: mainnet.id });

  const label = address
    ? ensName ?? truncateAddress(address, 5)
    : isConnecting
      ? "Connecting"
      : "Connect a wallet";

  return (
    <Button {...props} onClick={() => void open()}>
      {label}
    </Button>
  );
}
