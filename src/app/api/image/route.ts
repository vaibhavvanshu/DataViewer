import { NextResponse } from "next/server";

// /api/image?url=http://example.com/photo.jpg
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const targetUrl = searchParams.get("url");

    if (!targetUrl) {
      return NextResponse.json({ error: "Missing url param" }, { status: 400 });
    }

    // Fetch the remote image
    const res = await fetch(targetUrl);

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch image" }, { status: 400 });
    }

    const contentType = res.headers.get("content-type") || "image/jpeg";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400" // cache for 1 day
      }
    });
  } catch (err) {
    return NextResponse.json({ error: "Proxy error" }, { status: 500 });
  }
}
