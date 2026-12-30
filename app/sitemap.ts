import type { MetadataRoute } from "next";
import { SITE_URL, intentPages } from "@/lib/seo";

import { guides } from "@/lib/guides";

/* Real dates only. Google ignores lastmod on a site where every page claims
   to have changed on the same day. Update a date when that page changes. */
const INTENT_UPDATED = new Date("2026-12-13");
const RELEASE = new Date("2026-12-30");

export default function sitemap(): MetadataRoute.Sitemap {
  const homeImages = [
    "/assets/demos/demo-1.webp",
    "/assets/demos/wedding-invite-7-501.webp",
    "/assets/demos/demo-15-mountain-502.webp",
  ].map((path) => `${SITE_URL}${path}`);

  const core: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: RELEASE,
      changeFrequency: "weekly",
      priority: 1,
      images: homeImages,
    },
    {
      url: `${SITE_URL}/proposals`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/photo-booth`,
      lastModified: RELEASE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    /* The memories routes are marked index:true in their own metadata, so
       they have to be listed here too. */
    {
      url: `${SITE_URL}/memories`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/memories/family-story`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/memories/family-moments`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/demos/family-moments/images/newborn.webp`],
    },
    {
      url: `${SITE_URL}/memories/wedding-memories`,
      lastModified: RELEASE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/memories/time-capsule`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const intent: MetadataRoute.Sitemap = intentPages.filter((page) => !page.noindex).map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: INTENT_UPDATED,
    changeFrequency: page.slug === "wedding-invitation-cost-india" ? "monthly" : "weekly",
    priority: page.slug === "wedding-invitation-website-india" ? 0.95 : 0.8,
  }));

  const guideEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/guides`, changeFrequency: "weekly", priority: 0.8 },
    ...guides.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...core, ...intent, ...guideEntries];
}
