import { readFile } from "node:fs/promises";
import path from "node:path";

// One favicon URL that wears the Santa hat until the end of 2 January 2027 (Lagos time), then goes back to normal.
const HAT_END = Date.UTC(2027, 0, 2, 23, 0); // 3 Jan 2027, 00:00 in Lagos (UTC+1)

export const dynamic = "force-dynamic";

export async function GET() {
  const file = Date.now() < HAT_END ? "icon-festive.svg" : "icon.svg";
  const svg = await readFile(path.join(process.cwd(), "public", file));
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600" } });
}
