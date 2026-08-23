export function truncateAddress(address: string, chars = 4): string {
    if (!address) return "";
    return `${address.slice(0, 2 + chars)}...${address.slice(-chars)}`;
}

export function formatBalance(raw: string | number, decimals = 6): string {
    const value = typeof raw === "string" ? Number(raw) : raw;
    if (Number.isNaN(value)) return "0.00";
    return value.toFixed(2);
}