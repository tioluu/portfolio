import { getSection } from "@/lib/content";

// Read-only, one address per section: /api/projects, /api/experience and so on.
export async function GET(request, { params }) {
  const section = await getSection((await params).section);

  if (!section) {
    return Response.json({ error: "No such section" }, { status: 404 });
  }

  return Response.json(section);
}
