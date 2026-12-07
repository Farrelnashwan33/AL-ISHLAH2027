import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ruang-islami-creative-alishlah.vercel.app";
  const now = new Date();

  const routes = [
    "",
    "/profil",
    "/program",
    "/dakwah",
    "/rishlah",
    "/galeri",
    "/jadwal",
    "/donasi",
    "/kontak",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/jadwal" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
