import { revalidatePath, revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import type { NextRequest } from "next/server";

type SanityWebhookBody = { _id?: string; _type?: string; slug?: string; beforeSlug?: string };
const contentTypes = new Set(["profile", "about", "project", "skillCategory", "experience", "research", "certification", "education", "contact", "siteSettings", "resume"]);

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "Revalidation is not configured." }, { status: 503 });
  try {
    const { isValidSignature, body } = await parseBody<SanityWebhookBody>(request, secret, true);
    if (!isValidSignature) return Response.json({ message: "Invalid signature." }, { status: 401 });
    if (!body?._type || !contentTypes.has(body._type)) return Response.json({ message: "Unsupported content event." }, { status: 400 });

    revalidateTag("sanity:portfolio", { expire: 0 });
    revalidateTag(`sanity:${body._type}`, { expire: 0 });
    for (const path of ["/", "/about", "/projects", "/research", "/experience", "/contact", "/sitemap.xml"]) revalidatePath(path);
    if (body._type === "project") {
      for (const slug of [body.slug, body.beforeSlug].filter((value): value is string => Boolean(value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)))) {
        revalidatePath(`/projects/${slug}`);
      }
      revalidatePath("/projects/[slug]", "page");
    }
    return Response.json({ revalidated: true, documentType: body._type });
  } catch {
    return Response.json({ message: "Invalid webhook payload." }, { status: 400 });
  }
}
