// Dirección del contrato USDT en la red configurada (Ethereum Sepolia por defecto).
// TODO: reemplazar por la dirección real de USDT en la red que uses.
const USDT_CONTRACT =
    process.env.NEXT_PUBLIC_USDT_CONTRACT ?? "0x7169D38820dfd117C3FA1f22a697dBA58d90BA06";

type WdkEvmAccount = {
    getTokenBalance: (tokenAddress: string) => Promise<bigint>;
    transfer: (opts: {
        to: string;
        tokenAddress: string;
        amount: string;
    }) => Promise<{ hash: string }>;
};

export async function getUsdtBalance(account: WdkEvmAccount): Promise<bigint> {
    return account.getTokenBalance(USDT_CONTRACT);
}

export async function sendUsdtPayment(
    account: WdkEvmAccount,
    toAddress: string,
    amount: string // ej. "2.50"
): Promise<{ hash: string }> {
    return account.transfer({
        to: toAddress,
        tokenAddress: USDT_CONTRACT,
        amount,
    });
}