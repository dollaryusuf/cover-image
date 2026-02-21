import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    // Random seed for variety
    const randomSeed = Math.floor(Math.random() * 1000000);
    
    // Pollinations URL (Works great on Vercel servers)
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${randomSeed}&nologo=true`;

    console.log("🚀 Generating on Vercel:", imageUrl);

    const response = await fetch(imageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    if (!response.ok) {
        throw new Error(`Pollinations API Error: ${response.statusText}`);
    }

    const buffer = await response.arrayBuffer();
    const base64Image = `data:image/jpeg;base64,${Buffer.from(buffer).toString("base64")}`;
    
    return NextResponse.json({ image: base64Image });

  } catch (error: any) {
    console.error("❌ Vercel Error:", error.message);
    return NextResponse.json({ error: error.message || "Failed to generate image" }, { status: 500 });
  }
}