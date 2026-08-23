"use client";

import { createContext, useCallback, useContext, useState, ReactNode } from "react";
import { initWdk, hasWallet } from "@/lib/wallet/connect";
import { getUsdcBalance } from "@/lib/wallet/transactions";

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
            const rawBal = await getUsdcBalance(acc);
            // USDC has 6 decimals: convert bigint raw units → human-readable string
            const usdc = Number(rawBal) / 1_000_000;
            setBalance(usdc.toFixed(2));
        } finally {
            setIsConnecting(false);
        }
    }, []);

    const disconnect = useCallback(() => {
        // Solo cierra la sesión en memoria; NO borra la seed guardada.
        // Borrar la seed = perder la wallet para siempre, eso solo debe pasar
        // con una acción explícita de "olvidar wallet", nunca con un click normal.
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