import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [{ url: `${site.url}/` }, ...getNotes().map((n) => ({ url: `${site.url}/notes/${n.slug}/` }))];
}
