// Dirección del contrato USDC en la red configurada (Ethereum Sepolia por defecto).
// TODO: reemplazar por la dirección real de USDC en la red que uses.
const USDC_CONTRACT =
    process.env.NEXT_PUBLIC_USDC_CONTRACT ?? "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";

type WdkEvmAccount = {
    getTokenBalance: (tokenAddress: string) => Promise<bigint>;
    transfer: (opts: {
        to: string;
        tokenAddress: string;
        amount: string;
    }) => Promise<{ hash: string }>;
};

export async function getUsdcBalance(account: WdkEvmAccount): Promise<bigint> {
    return account.getTokenBalance(USDC_CONTRACT);
}

export async function sendUsdcPayment(
    account: WdkEvmAccount,
    toAddress: string,
    amount: string // ej. "2.50"
): Promise<{ hash: string }> {
    return account.transfer({
        to: toAddress,
        tokenAddress: USDC_CONTRACT,
        amount,
    });
}