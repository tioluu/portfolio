import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";

// Everything public is cached under this tag. Saving in /admin clears it, so
// the pages stay fast and still change straight after an edit.
export const CONTENT_TAG = "content";

const visibleSection = {
  slug: true,
  title: true,
  showTitle: true,
  body: true,
  footnote: true,
  entries: {
    where: { published: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: {
      id: true,
      label: true,
      title: true,
      place: true,
      text: true,
      href: true,
      notes: true,
      stack: true,
    },
  },
};

export async function getSections(page) {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");

  return prisma.section.findMany({
    where: { page, published: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: visibleSection,
  });
}

export async function getSection(slug) {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");

  return prisma.section.findFirst({
    where: { slug, published: true },
    select: visibleSection,
  });
}

export async function getTexts() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");

  const rows = await prisma.text.findMany();
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}
