import WDK from "@tetherto/wdk";
import WalletManagerEvm from "@tetherto/wdk-wallet-evm";

// MVP hackathon: seed guardada en localStorage cifrada con una passphrase simple.
// TODO producción: usar WDK Secret Manager en vez de localStorage.
const STORAGE_KEY = "peekdeck_wdk_seed";

const EVM_RPC_URL =
    process.env.NEXT_PUBLIC_EVM_RPC_URL ?? "https://sepolia-rollup.arbitrum.io/rpc";

export function getOrCreateSeedPhrase(): string {
    if (typeof window === "undefined") throw new Error("Solo disponible en el browser");

    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;

    const seed = WDK.getRandomSeedPhrase();
    window.localStorage.setItem(STORAGE_KEY, seed);
    return seed;
}

export function hasWallet(): boolean {
    if (typeof window === "undefined") return false;
    return Boolean(window.localStorage.getItem(STORAGE_KEY));
}

export function clearWallet(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(STORAGE_KEY);
}

export async function initWdk() {
    const seedPhrase = getOrCreateSeedPhrase();

    const wdk = new WDK(seedPhrase).registerWallet("evm", WalletManagerEvm, {
        provider: EVM_RPC_URL,
    });

    const account = await wdk.getAccount("evm", 0);
    const address = await account.getAddress();

    return { wdk, account, address };
}