import { FrameRequest, getFrameHtmlResponse } from "@coinbase/onchainkit/frame";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body: FrameRequest = await req.json();

  // Get the challenge ID from the URL or button action
  const url = new URL(req.url);
  const challengeId = url.searchParams.get("id") || "1";

  // Mock challenge data
  const challenge = {
    id: challengeId,
    title: "Bench 225 lbs",
    stakeAmount: 50,
    deadline: "2024-12-31",
  };

  // Handle button clicks
  if (body.untrustedData?.buttonIndex === 1) {
    // Bet YES button clicked
    return new NextResponse(
      getFrameHtmlResponse({
        buttons: [
          {
            label: "✅ Bet YES Placed!",
            action: "post",
          },
        ],
        image: {
          src: `${url.origin}/api/frame-image?action=yes&id=${challengeId}`,
          aspectRatio: "1:1",
        },
        postUrl: `${url.origin}/api/frame`,
      })
    );
  }

  if (body.untrustedData?.buttonIndex === 2) {
    // Bet NO button clicked
    return new NextResponse(
      getFrameHtmlResponse({
        buttons: [
          {
            label: "❌ Bet NO Placed!",
            action: "post",
          },
        ],
        image: {
          src: `${url.origin}/api/frame-image?action=no&id=${challengeId}`,
          aspectRatio: "1:1",
        },
        postUrl: `${url.origin}/api/frame`,
      })
    );
  }

  // Initial frame display
  return new NextResponse(
    getFrameHtmlResponse({
      buttons: [
        {
          label: "Bet YES",
          action: "post",
        },
        {
          label: "Bet NO",
          action: "post",
        },
      ],
      image: {
        src: `${url.origin}/api/frame-image?action=default&id=${challengeId}`,
        aspectRatio: "1:1",
      },
      postUrl: `${url.origin}/api/frame?id=${challengeId}`,
    })
  );
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const url = new URL(req.url);
  const challengeId = url.searchParams.get("id") || "1";

  // Mock challenge data
  const challenge = {
    id: challengeId,
    title: "Bench 225 lbs",
    stakeAmount: 50,
    deadline: "2024-12-31",
  };

  return new NextResponse(
    getFrameHtmlResponse({
      buttons: [
        {
          label: "Bet YES",
          action: "post",
        },
        {
          label: "Bet NO",
          action: "post",
        },
      ],
      image: {
        src: `${url.origin}/api/frame-image?action=default&id=${challengeId}`,
        aspectRatio: "1:1",
      },
      postUrl: `${url.origin}/api/frame?id=${challengeId}`,
    })
  );
}

