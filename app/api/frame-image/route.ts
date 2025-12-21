import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "default";
  const challengeId = url.searchParams.get("id") || "1";

  // Mock challenge data
  const challenge = {
    id: challengeId,
    title: "Bench 225 lbs",
    stakeAmount: 50,
    deadline: "2024-12-31",
  };

  // Generate a simple SVG image for the frame
  const svg = `
    <svg width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" fill="#09090B"/>
      <text x="300" y="200" font-family="Inter, sans-serif" font-size="32" font-weight="bold" fill="#D2F800" text-anchor="middle">Rackd Challenge</text>
      <text x="300" y="280" font-family="Inter, sans-serif" font-size="24" fill="#FFFFFF" text-anchor="middle">${challenge.title}</text>
      <text x="300" y="330" font-family="Inter, sans-serif" font-size="18" fill="#D2F800" text-anchor="middle">Stake: ${challenge.stakeAmount} USDC</text>
      <text x="300" y="380" font-family="Inter, sans-serif" font-size="16" fill="#999999" text-anchor="middle">Deadline: ${challenge.deadline}</text>
      ${action === "yes" ? '<text x="300" y="450" font-family="Inter, sans-serif" font-size="20" fill="#00FF00" text-anchor="middle">✅ Bet YES Placed!</text>' : ""}
      ${action === "no" ? '<text x="300" y="450" font-family="Inter, sans-serif" font-size="20" fill="#FF0000" text-anchor="middle">❌ Bet NO Placed!</text>' : ""}
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=0",
    },
  });
}

