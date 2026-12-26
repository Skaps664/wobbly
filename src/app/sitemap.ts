import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const legal = ["/privacy", "/privacy/children", "/terms", "/cookies"];
const pages = ["", "/safety", "/help", "/about", "/contact", "/get-the-app", "/privacy/kids", "/delete-data", "/accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...(site.policiesAreDrafts ? [] : legal)].map((p) => ({ url: site.url + p }));
}
