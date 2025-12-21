const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "eyJmaWQiOjQ2MTM4NCwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDM5NjQ0MUIyMTM3MjVkMzljRTJiMjcwNzE5QzdjMDk2MmE0OUZmZWIifQ",
    payload: "eyJkb21haW4iOiJyYWNrZC1uaW5lLnZlcmNlbC5hcHAifQ",
    signature: "7EfjVTiSOqH/TuSUMDUpMETaV8g9f4O3C5kvQG5JljouS/cbink4Zsabdeh+Hwi+kyjm1MJuUPbdAm+BoyCwoBs="
  },
  miniapp: {
    version: "1",
    name: "Rackd", 
    subtitle: "Social Betting for Fitness", 
    description: "Bet on fitness challenges with friends",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/blue-icon.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#09090B",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "social",
    tags: ["fitness", "betting", "social", "challenges"],
    heroImageUrl: `${ROOT_URL}/blue-hero.png`, 
    tagline: "Bet on fitness challenges",
    ogTitle: "Rackd - Social Betting for Fitness",
    ogDescription: "Bet on fitness challenges with friends on Base",
    ogImageUrl: `${ROOT_URL}/blue-hero.png`,
  },
} as const;

