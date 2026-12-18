import type { MetadataRoute } from "next";
import { getDocuments, getNotices, getServices, getWorks } from "@/lib/content";
import { isPublicDocument, isPublicNotice, isPublicWork } from "@/lib/public-route";
import { siteOrigin } from "@/lib/site";

const PATHS = [
  "/",
  "/village",
  "/village/story",
  "/tourism",
  "/contact",
  "/notices",
  "/notices/archive",
  "/works",
  "/documents",
  "/services",
  "/services/schemes",
  "/search",
];

function day(iso: string | undefined): string | undefined {
  if (!iso) return undefined;
  const value = iso.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

function localized(origin: string, path: string, lastModified?: string): MetadataRoute.Sitemap {
  const mr = `${origin}${path}`;
  const en = `${origin}${path === "/" ? "/en" : `/en${path}`}`;
  const alternates = {
    languages: {
      "mr-IN": mr,
      "en-IN": en,
      "x-default": mr,
    },
  };
  const shared = lastModified ? { lastModified, alternates } : { alternates };
  return [
    { url: mr, ...shared },
    { url: en, ...shared },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Next writes each loc verbatim and does not add a host. The sitemap protocol
  // needs an absolute URL, so omit every entry when NEXT_PUBLIC_SITE_URL is
  // missing, not http(s), or a vercel.app host. No preview host is invented.
  const origin = siteOrigin();
  if (!origin) return [];

  const paths = new Map<string, string | undefined>();
  for (const path of PATHS) paths.set(path, undefined);
  for (const notice of getNotices()) {
    if (!isPublicNotice(notice)) continue;
    paths.set(`/notices/${encodeURIComponent(notice.id)}`, day(notice.updatedAt));
  }
  for (const work of getWorks()) {
    if (!isPublicWork(work)) continue;
    paths.set(`/works/${encodeURIComponent(work.id)}`, day(work.updatedAt));
  }
  for (const document of getDocuments()) {
    if (!isPublicDocument(document)) continue;
    paths.set(`/documents/${encodeURIComponent(document.id)}`, day(document.updatedAt));
  }
  for (const service of getServices()) {
    const path = `/services/${encodeURIComponent(service.id)}`;
    if (!paths.has(path)) paths.set(path, day(service.updatedAt));
  }

  return [...paths.entries()].flatMap(([path, lastModified]) => localized(origin, path, lastModified));
}
