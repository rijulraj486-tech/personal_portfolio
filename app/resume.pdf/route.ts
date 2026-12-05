import { sanityClient } from "@/sanity/lib/client";

export async function GET() {
  if (!sanityClient) return new Response(null, { status: 404 });
  try {
    const resume = await sanityClient.withConfig({ useCdn: false }).fetch<{ enabled: boolean; url?: string } | null>(`*[_type == "resume" && _id == "resume"][0]{"enabled": publicDownloadEnabled, "url": file.asset->url}`, {}, { next: { revalidate: 300, tags: ["sanity:resume", "sanity:portfolio"] } });
    if (!resume?.enabled || !resume.url || !resume.url.startsWith("https://cdn.sanity.io/files/")) return new Response(null, { status: 404 });
    return Response.redirect(resume.url, 307);
  } catch {
    return new Response(null, { status: 503 });
  }
}
