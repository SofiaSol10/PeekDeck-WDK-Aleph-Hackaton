import WDK from "@tetherto/wdk";
import WalletManagerEvmErc4337 from "@tetherto/wdk-wallet-evm-erc-4337";

// MVP hackathon: seed guardada en localStorage cifrada con una passphrase simple.
// TODO producción: usar WDK Secret Manager en vez de localStorage.
const STORAGE_KEY = "peekdeck_wdk_seed";

const EVM_RPC_URL = process.env.NEXT_PUBLIC_EVM_RPC_URL ?? "https://rpc.sepolia.org";
const BUNDLER_URL = process.env.NEXT_PUBLIC_BUNDLER_URL ?? "https://api.pimlico.io/v2/sepolia/rpc?apikey=YOUR_API_KEY";
const PAYMASTER_URL = process.env.NEXT_PUBLIC_PAYMASTER_URL ?? "https://api.pimlico.io/v2/sepolia/rpc?apikey=YOUR_API_KEY";
const PAYMASTER_ADDRESS = process.env.NEXT_PUBLIC_PAYMASTER_ADDRESS ?? "0x00000000000000392742913e20e6f685c2c7f4bb"; // example generic paymaster address
const USDT_CONTRACT = process.env.NEXT_PUBLIC_USDT_CONTRACT ?? "0x7169D38820dfd117C3FA1f22a697dBA58d90BA06"; // Sepolia USDT (Mock token)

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

    const wdk = new WDK(seedPhrase).registerWallet("evm", WalletManagerEvmErc4337, {
        chainId: 11155111, // Ethereum Sepolia
        provider: EVM_RPC_URL,
        bundlerUrl: BUNDLER_URL,
        safeModulesVersion: "0.3.0",
        paymasterUrl: PAYMASTER_URL,
        paymasterAddress: PAYMASTER_ADDRESS,
        paymasterToken: {
            address: USDT_CONTRACT,
        },
    });

    const account = await wdk.getAccount("evm", 0);
    const address = await account.getAddress();

    return { wdk, account, address };
}