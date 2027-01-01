-- CreateEnum
CREATE TYPE "Section" AS ENUM ('NOW', 'PATH', 'EDUCATION', 'PROJECT', 'EXPERIENCE', 'INTEREST');

-- CreateTable
CREATE TABLE "Entry" (
    "id" TEXT NOT NULL,
    "section" "Section" NOT NULL,
    "label" TEXT NOT NULL,
    "title" TEXT,
    "place" TEXT,
    "text" TEXT,
    "href" TEXT,
    "notes" TEXT[],
    "stack" TEXT[],
    "position" INTEGER NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Entry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Text" (
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Text_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE INDEX "Entry_section_position_idx" ON "Entry"("section", "position");
