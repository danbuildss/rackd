import { createConfig, http } from "wagmi";
import { base } from "wagmi/chains";

// Wagmi configuration with real contract
// For Farcaster Mini Apps, wallet connection is handled by OnchainKitProvider
// which automatically configures the necessary connectors
export const config = createConfig({
  chains: [base],
  connectors: [],
  transports: {
    [base.id]: http(),
  },
});

