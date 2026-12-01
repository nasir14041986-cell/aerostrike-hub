export type Story = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  date: string | null;
  credit: string | null;
  sourceUrl: string | null;
  kind: string;
};

const first = (...values: any[]) => values.find(v => v !== undefined && v !== null && v !== "");

function normalizeItem(item: any, index: number): Story {
  const id = String(first(item.id, item.story_id, item.asset_id, item.uid, index));
  const media = first(item.thumbnail, item.thumbnail_url, item.image, item.image_url,
    item.preview, item.media?.thumbnail, item.media?.url, item.files?.[0]?.url);
  const sourceUrl = first(item.url, item.public_url, item.detail_url, item.share_url,
    item.links?.self, item.id ? `https://www.dvidshub.net/news/${item.id}` : null);
  return {
    id,
    title: String(first(item.title, item.headline, item.name, "Untitled DVIDS item")),
    description: String(first(item.description, item.caption, item.summary, item.teaser, "")),
    image: typeof media === "string" && /^https?:\/\//i.test(media) ? media : null,
    date: first(item.date, item.release_date, item.created, item.timestamp) ?? null,
    credit: first(item.credit, item.photographer, item.author, item.byline) ?? null,
    sourceUrl: typeof sourceUrl === "string" ? sourceUrl : null,
    kind: String(first(item.type, item.media_type, item.category, "DVIDS")),
  };
}

export function parseDvidsPayload(payload: any): Story[] {
  // DVIDS API response shapes can vary by endpoint/version. Adjust this adapter
  // to the exact response schema supplied with your DVIDS API credentials.
  const candidates = [
    payload?.results, payload?.data?.results, payload?.data, payload?.items,
    payload?.response?.results, payload?.response?.data
  ];
  const list = candidates.find(Array.isArray) ?? [];
  return list.map(normalizeItem);
}

export async function getDvidsStories(): Promise<Story[]> {
  const endpoint = process.env.DVIDS_API_URL;
  const key = process.env.DVIDS_API_KEY;
  if (!endpoint || !key || key.includes("PASTE_")) {
    throw new Error("DVIDS API belum dikonfigurasi. Isi DVIDS_API_URL dan DVIDS_API_KEY.");
  }

  const url = new URL(endpoint);
  // Parameter umum ini harus dicocokkan dengan dokumentasi/API access DVIDS Anda.
  url.searchParams.set("api_key", key);
  url.searchParams.set("page", "1");
  url.searchParams.set("page_size", process.env.DVIDS_PAGE_SIZE || "30");

  const response = await fetch(url.toString(), {
    headers: { "Accept": "application/json" },
    next: { revalidate: 3600 }
  });
  if (!response.ok) throw new Error(`DVIDS API merespons HTTP ${response.status}`);
  const payload = await response.json();
  return parseDvidsPayload(payload);
}
