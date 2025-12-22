import { NextRequest, NextResponse } from "next/server";

// Frame types and utilities
interface FrameRequest {
  untrustedData?: {
    buttonIndex?: number;
    fid?: number;
    url?: string;
  };
}

function getFrameHtmlResponse(options: {
  buttons: Array<{ label: string; action: string }>;
  image: { src: string; aspectRatio: string };
  postUrl: string;
}): string {
  const buttonsHtml = options.buttons
    .map(
      (btn, idx) =>
        `<meta property="fc:frame:button:${idx + 1}" content="${btn.label}" />`
    )
    .join("\n    ");

  return `<!DOCTYPE html>
<html>
  <head>
    <meta property="fc:frame" content="vNext" />
    <meta property="fc:frame:image" content="${options.image.src}" />
    <meta property="fc:frame:image:aspect_ratio" content="${options.image.aspectRatio}" />
    ${buttonsHtml}
    <meta property="fc:frame:post_url" content="${options.postUrl}" />
    <title>Rackd Challenge</title>
  </head>
  <body>
    <h1>Rackd Challenge</h1>
  </body>
</html>`;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body: FrameRequest = await req.json();

  // Get the challenge ID from the URL or button action
  const url = new URL(req.url);
  const challengeId = url.searchParams.get("id") || "1";

  // Mock challenge data (unused for now, but kept for future use)
  const _challenge = {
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

  // Mock challenge data (unused for now, but kept for future use)
  const _challenge = {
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

