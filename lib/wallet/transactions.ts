// Dirección del contrato USDC en la red configurada (Arbitrum Sepolia por defecto).
// TODO: reemplazar por la dirección real de USDC en la red que uses.
const USDC_CONTRACT =
    process.env.NEXT_PUBLIC_USDC_CONTRACT ?? "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4";

type WdkEvmAccount = {
    getBalance: (opts?: { tokenAddress?: string }) => Promise<string>;
    sendTransaction: (opts: {
        to: string;
        tokenAddress?: string;
        amount: string;
    }) => Promise<{ hash: string }>;
};

export async function getUsdcBalance(account: WdkEvmAccount): Promise<string> {
    return account.getBalance({ tokenAddress: USDC_CONTRACT });
}

export async function sendUsdcPayment(
    account: WdkEvmAccount,
    toAddress: string,
    amount: string // ej. "2.50"
): Promise<{ hash: string }> {
    return account.sendTransaction({
        to: toAddress,
        tokenAddress: USDC_CONTRACT,
        amount,
    });
}