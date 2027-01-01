-- Turns the fixed list of sections into a table, keeping existing content.

-- A table and a type can't share a name in PostgreSQL.
ALTER TYPE "Section" RENAME TO "OldSection";

-- CreateEnum
CREATE TYPE "Page" AS ENUM ('ABOUT', 'WORK', 'OFF_THE_CLOCK');

-- CreateTable
CREATE TABLE "Section" (
    "id" TEXT NOT NULL,
    "page" "Page" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "showTitle" BOOLEAN NOT NULL DEFAULT true,
    "body" TEXT,
    "footnote" TEXT,
    "position" INTEGER NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Section_pkey" PRIMARY KEY ("id")
);

-- Move the old sections across. An empty database gets its content from the seed.
INSERT INTO "Section" ("id", "page", "slug", "title", "showTitle", "position", "updatedAt")
SELECT v.id, v.page::"Page", v.slug, v.title, v.show_title, v.position, CURRENT_TIMESTAMP
FROM (
  VALUES
    ('section_now', 'ABOUT', 'now', 'Right now', true, 0),
    ('section_path', 'ABOUT', 'path', 'How I got here', true, 1),
    ('section_education', 'ABOUT', 'education', 'Where I learned', true, 2),
    ('section_projects', 'WORK', 'projects', 'Projects', true, 0),
    ('section_experience', 'WORK', 'experience', 'Experience', true, 1),
    ('section_toolbox', 'WORK', 'toolbox', 'Toolbox', true, 2),
    ('section_interests', 'OFF_THE_CLOCK', 'interests', 'Things I like', false, 0)
) AS v (id, page, slug, title, show_title, position)
WHERE EXISTS (SELECT 1 FROM "Entry") OR EXISTS (SELECT 1 FROM "Text");

UPDATE "Section" SET "body" = (SELECT "value" FROM "Text" WHERE "key" = 'work.toolbox') WHERE "slug" = 'toolbox';
UPDATE "Section" SET "footnote" = (SELECT "value" FROM "Text" WHERE "key" = 'work.also') WHERE "slug" = 'projects';
DELETE FROM "Text" WHERE "key" IN ('work.toolbox', 'work.also');

-- AlterTable
ALTER TABLE "Entry" ADD COLUMN "sectionId" TEXT;
UPDATE "Entry" SET "sectionId" = CASE "section"::TEXT
    WHEN 'NOW' THEN 'section_now'
    WHEN 'PATH' THEN 'section_path'
    WHEN 'EDUCATION' THEN 'section_education'
    WHEN 'PROJECT' THEN 'section_projects'
    WHEN 'EXPERIENCE' THEN 'section_experience'
    WHEN 'INTEREST' THEN 'section_interests'
  END;
ALTER TABLE "Entry" ALTER COLUMN "sectionId" SET NOT NULL;

DROP INDEX "Entry_section_position_idx";
ALTER TABLE "Entry" DROP COLUMN "section";
DROP TYPE "OldSection";

-- CreateIndex
CREATE UNIQUE INDEX "Section_slug_key" ON "Section"("slug");
CREATE INDEX "Section_page_position_idx" ON "Section"("page", "position");
CREATE INDEX "Entry_sectionId_position_idx" ON "Entry"("sectionId", "position");

-- AddForeignKey
ALTER TABLE "Entry" ADD CONSTRAINT "Entry_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "Section"("id") ON DELETE CASCADE ON UPDATE CASCADE;
