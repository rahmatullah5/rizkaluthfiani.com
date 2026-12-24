/** @format */

import type { MetadataRoute } from "next";
import { SITE_URL, UPDATED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: UPDATED },
    { url: `${SITE_URL}/resume`, lastModified: UPDATED },
  ];
}
