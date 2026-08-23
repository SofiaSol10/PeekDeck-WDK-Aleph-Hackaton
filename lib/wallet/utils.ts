export function truncateAddress(address: string, chars = 4): string {
    if (!address) return "";
    return `${address.slice(0, 2 + chars)}...${address.slice(-chars)}`;
}

export function formatBalance(raw: string | number | bigint, decimals = 6): string {
    if (typeof raw === "bigint") {
        const divisor = 10n ** BigInt(decimals);
        const whole = raw / divisor;
        const fraction = raw % divisor;
        const value = Number(whole) + Number(fraction) / Number(divisor);
        return value.toFixed(2);
    }

    const value = typeof raw === "string" ? Number(raw) : raw;
    if (Number.isNaN(value)) return "0.00";
    return value.toFixed(2);
}