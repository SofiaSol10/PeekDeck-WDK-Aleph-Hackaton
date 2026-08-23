"use client";

import { createContext, useCallback, useContext, useState, ReactNode } from "react";
import { initWdk, clearWallet, hasWallet } from "./connect";
import { getUsdcBalance } from "./transactions";

type WalletContextType = {
    address: string | null;
    balance: string | null;
    isConnecting: boolean;
    isConnected: boolean;
    connect: () => Promise<void>;
    disconnect: () => void;
    account: any; // WDK EVM account, tipado real vendrá del SDK
};

const WalletContext = createContext<WalletContextType | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
    const [address, setAddress] = useState<string | null>(null);
    const [balance, setBalance] = useState<string | null>(null);
    const [account, setAccount] = useState<any>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    const connect = useCallback(async () => {
        setIsConnecting(true);
        try {
            const { account: acc, address: addr } = await initWdk();
            setAccount(acc);
            setAddress(addr);
            const bal = await getUsdcBalance(acc);
            setBalance(bal);
        } finally {
            setIsConnecting(false);
        }
    }, []);

    const disconnect = useCallback(() => {
        clearWallet();
        setAddress(null);
        setBalance(null);
        setAccount(null);
    }, []);

    return (
        <WalletContext.Provider
            value={{
                address,
                balance,
                account,
                isConnecting,
                isConnected: Boolean(address),
                connect,
                disconnect,
            }}
        >
            {children}
        </WalletContext.Provider>
    );
}

export function useWallet() {
    const ctx = useContext(WalletContext);
    if (!ctx) throw new Error("useWallet debe usarse dentro de <WalletProvider>");
    return ctx;
}

export { hasWallet };