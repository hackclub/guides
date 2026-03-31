import Airtable from "airtable";

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!);

export type Guide = {
  id: string;
  name: string;
  description: string;
  image: string | null;
  type: string[];
  link: string | null;
};

export async function getGuides() {
    const records = await base(process.env.AIRTABLE_TABLE_NAME!).select().all();

return records.map((r) => ({
    id: r.id,
    name: r.get("Name") as string,
    description: r.get("Description") as string,
    image: r.get("Image") as string | null,
    type: (r.get("Type") as string[]) || [],
    link: r.get("Link") as string | null,
  }));
}