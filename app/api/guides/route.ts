import { getGuides, type Guide } from "@/app/lib/airtable";
import { NextResponse } from "next/server";

export async function GET() {
  const guides = (await getGuides()).map((guide: Guide) => ({
    id: guide.id,
    title: guide.name,
    description: guide.description,
    imageUrl: (guide.image && guide.image.includes("hc-cdn")) ? ("http://cdn.hackclub.com/rescue?url=" + guide.image) : guide.image,
    link: guide.link,
  }));

  
  console.log("Guides from Airtable:", JSON.stringify(guides, null, 2));
  return NextResponse.json(guides);
}
