import { createConfig, http } from "wagmi";
import { base } from "wagmi/chains";
import { coinbaseWallet } from "@wagmi/connectors";

// Wagmi configuration with real contract
export const config = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: "Rackd",
      preference: "smartWalletOnly",
    }),
  ],
  transports: {
    [base.id]: http(),
  },
});

