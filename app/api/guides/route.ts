import { getGuides } from "@/app/lib/airtable";
import { NextResponse } from "next/server";

export async function GET() {
  const guides = await getGuides();
  console.log("Guides from Airtable:", JSON.stringify(guides, null, 2));
  return NextResponse.json(guides);
}
