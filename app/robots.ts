import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }, sitemap: "https://personal-portfolio-three-lime-59.vercel.app/sitemap.xml" };
}
