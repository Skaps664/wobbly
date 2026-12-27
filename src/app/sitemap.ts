import type { MetadataRoute } from "next";
import { QUESTIONS } from "@/lib/questions";
import { site } from "@/lib/site";

const legal = ["/privacy", "/privacy/children", "/terms", "/cookies", "/safety/danger"];
const pages = ["", "/safety", "/help", "/about", "/contact", "/get-the-app", "/privacy/kids", "/delete-data", "/accessibility", "/questions", ...QUESTIONS.map((q) => `/questions/${q.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...(site.policiesAreDrafts ? [] : legal)].map((p) => ({ url: site.url + p }));
}
