"use client";

import { useWallet } from "@/lib/wallet/provider";
import { truncateAddress } from "@/lib/wallet/utils";

export function ConnectWallet() {
    const { address, isConnected, isConnecting, connect, disconnect } = useWallet();

    if (isConnected && address) {
        return (
            <button
                onClick={disconnect}
                className="rounded-md border border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 text-sm text-[var(--foreground)] hover:bg-[var(--card)]"
            >
                {truncateAddress(address)}
            </button>
        );
    }

    return (
        <button
            onClick={connect}
            disabled={isConnecting}
            className="rounded-md bg-[var(--primary)] px-3 py-1.5 text-sm font-medium text-black hover:opacity-90 disabled:opacity-50"
        >
            {isConnecting ? "Conectando..." : "Conectar wallet"}
        </button>
    );
}