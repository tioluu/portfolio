"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import { prisma } from "@/lib/prisma";
import { entryFields, pages, sectionFields, texts } from "@/lib/sections";

const MAX_LENGTH = 2000;
const inOrder = [{ position: "asc" }, { createdAt: "asc" }];

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isWebAddress(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

// Reads a form against its list of fields and stops at the first problem.
function read(fields, formData) {
  const data = {};

  for (const [key, field] of Object.entries(fields)) {
    const value = clean(formData.get(key));

    if (!value && !field.optional) {
      return { error: `${field.name} can't be empty.` };
    }
    if (value.length > MAX_LENGTH) {
      return { error: `${field.name} is too long.` };
    }
    if (value && field.type === "url" && !isWebAddress(value)) {
      return { error: `${field.name} must start with https://` };
    }
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return { error: "That email address doesn't look right." };
    }

    data[key] = field.list
      ? value.split("\n").map(clean).filter(Boolean)
      : value || null;
  }

  return { data };
}

// The section's address in the API, such as /api/side-projects.
async function makeSlug(title) {
  const base =
    title
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section";

  // /api/auth is taken by the sign-in.
  const taken = new Set(["auth"]);
  const rows = await prisma.section.findMany({ select: { slug: true } });
  rows.forEach((row) => taken.add(row.slug));

  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}

// Swaps an item with its neighbour, then numbers the list again from 0.
async function move(model, where, id, direction) {
  const list = await model.findMany({
    where,
    orderBy: inOrder,
    select: { id: true },
  });
  const from = list.findIndex((item) => item.id === id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= list.length) return;

  [list[from], list[to]] = [list[to], list[from]];
  await prisma.$transaction(
    list.map((item, position) =>
      model.update({ where: { id: item.id }, data: { position } }),
    ),
  );
}

export async function saveSection(previous, formData) {
  await requireAdmin();

  const { data, error } = read(sectionFields, formData);
  if (error) return { error };
  data.showTitle = formData.get("showTitle") === "on";
  data.published = formData.get("published") === "on";

  const id = clean(formData.get("id"));
  if (id) {
    const { count } = await prisma.section.updateMany({ where: { id }, data });
    if (count === 0) return { error: "That section no longer exists." };
  } else {
    const key = clean(formData.get("page"));
    const page = Object.hasOwn(pages, key) && pages[key].page;
    if (!page) return { error: "Unknown page." };

    const last = await prisma.section.aggregate({
      where: { page },
      _max: { position: true },
    });
    await prisma.section.create({
      data: {
        ...data,
        page,
        slug: await makeSlug(data.title),
        position: (last._max.position ?? -1) + 1,
      },
    });
  }

  updateTag(CONTENT_TAG);
  return { ok: id ? "Saved." : "Added." };
}

export async function moveSection(id, direction) {
  await requireAdmin();

  const section = await prisma.section.findUnique({ where: { id: String(id) } });
  if (!section) return;

  await move(prisma.section, { page: section.page }, section.id, direction);
  updateTag(CONTENT_TAG);
}

export async function deleteSection(id) {
  await requireAdmin();

  await prisma.section.deleteMany({ where: { id: String(id) } });
  updateTag(CONTENT_TAG);
}

export async function saveEntry(previous, formData) {
  await requireAdmin();

  const { data, error } = read(entryFields, formData);
  if (error) return { error };
  if (!data.title && !data.text) return { error: "Add a title or some text." };
  data.published = formData.get("published") === "on";

  const id = clean(formData.get("id"));
  if (id) {
    const { count } = await prisma.entry.updateMany({ where: { id }, data });
    if (count === 0) return { error: "That item no longer exists." };
  } else {
    const sectionId = clean(formData.get("sectionId"));
    const section = await prisma.section.findUnique({ where: { id: sectionId } });
    if (!section) return { error: "That section no longer exists." };

    const last = await prisma.entry.aggregate({
      where: { sectionId },
      _max: { position: true },
    });
    await prisma.entry.create({
      data: { ...data, sectionId, position: (last._max.position ?? -1) + 1 },
    });
  }

  updateTag(CONTENT_TAG);
  return { ok: id ? "Saved." : "Added." };
}

export async function moveEntry(id, direction) {
  await requireAdmin();

  const entry = await prisma.entry.findUnique({ where: { id: String(id) } });
  if (!entry) return;

  await move(prisma.entry, { sectionId: entry.sectionId }, entry.id, direction);
  updateTag(CONTENT_TAG);
}

export async function deleteEntry(id) {
  await requireAdmin();

  await prisma.entry.deleteMany({ where: { id: String(id) } });
  updateTag(CONTENT_TAG);
}

export async function saveTexts(previous, formData) {
  await requireAdmin();

  const key = clean(formData.get("page"));
  if (!Object.hasOwn(texts, key)) return { error: "Unknown page." };

  const { data, error } = read(texts[key], formData);
  if (error) return { error };

  await prisma.$transaction(
    Object.entries(data).map(([name, value]) =>
      prisma.text.upsert({
        where: { key: name },
        update: { value },
        create: { key: name, value },
      }),
    ),
  );
  updateTag(CONTENT_TAG);
  return { ok: "Saved." };
}
