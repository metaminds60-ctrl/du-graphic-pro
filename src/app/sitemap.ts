import type { MetadataRoute } from "next";

const baseUrl = "https://du-graphic-pro.vercel.app";
const routes = [
  "",
  "/services",
  "/services/graphic-design",
  "/services/printing-services",
  "/services/notebook-manufacturing",
  "/services/web-development",
  "/services/stationery-items",
  "/services/marketing-materials",
  "/portfolio",
  "/about",
  "/contact",
  "/get-quote",
  "/careers",
  "/terms",
  "/privacy",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
