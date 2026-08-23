# PeekDeck (WDK Aleph Hackathon - Track 2)

PeekDeck is a gasless flashcard and presentation app where users can purchase decks from creators seamlessly using USDT, without ever needing to hold native gas (ETH) on the Ethereum Sepolia testnet.

This project was built for **Track 2 — Build something gasless** of the Aleph Hackathon.

## What we built
We built a Zero-to-first-payment onboarding experience. A user lands on the app, generates a fresh wallet, and can immediately purchase a deck using USDT. All transaction fees are paid by a paymaster under the ERC-4337 standard. 
This provides a non-crypto-native friendly UX since they don't have to worry about "gas fees" or bridging native tokens to interact with the platform.

## WDK Integration & Permalinks

Our WDK integration relies on the `@tetherto/wdk-wallet-evm-erc-4337` gasless module for EVM.

**Direct GitHub Links to the integration:**
- [Wallet Initialization with Paymaster (lib/wallet/connect.ts)](https://github.com/SofiaSol10/PeekDeck-WDK-Aleph-Hackaton/blob/main/lib/wallet/connect.ts#L30-L40): This is where we configure the ERC-4337 wallet manager with Pimlico's Bundler and Paymaster to sponsor gas fees in USDT.
- [Transaction Logic (lib/wallet/transactions.ts)](https://github.com/SofiaSol10/PeekDeck-WDK-Aleph-Hackaton/blob/main/lib/wallet/transactions.ts#L18-L26): The gasless `transfer` execution where the WDK wallet directly handles the UserOperation.
- [Wallet Provider Context (lib/wallet/provider.tsx)](https://github.com/SofiaSol10/PeekDeck-WDK-Aleph-Hackaton/blob/main/lib/wallet/provider.tsx#L25-L38): Connecting the frontend to the WDK logic.

## WDK Packages Used
- `@tetherto/wdk` (v1.0.0-beta.16)
- `@tetherto/wdk-wallet-evm-erc-4337` (v1.0.0-beta.16)
- `@tetherto/wdk-wallet-evm` (v1.0.0-beta.17)

## Network and Token Details
- **Chain:** Ethereum Sepolia (Testnet, Chain ID 11155111)
- **Token:** Sepolia USDT (`0x7169D38820dfd117C3FA1f22a697dBA58d90BA06`)
- **Paymaster / Bundler:** Pimlico 

## Setup Instructions

From a clean clone, follow these steps to run the demo locally:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy the example environment file:
   ```bash
   cp env.local.example .env.local
   ```
   Open `.env.local` and add your **Pimlico API Key** to the `NEXT_PUBLIC_BUNDLER_URL` and `NEXT_PUBLIC_PAYMASTER_URL` variables.

3. **Run the app:**
   ```bash
   npm run dev
   ```
4. Navigate to `http://localhost:3000` to try the app.