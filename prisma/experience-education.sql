-- Adds the experience and education tables. They start empty: fill them in the admin panel.
-- Safe to run more than once: existing rows are never changed.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.5.0.

CREATE TABLE IF NOT EXISTS "Experience" (
  "id" TEXT NOT NULL,
  "organization" TEXT NOT NULL,
  "location" TEXT,
  "url" TEXT,
  "img" TEXT,
  "position" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Experience_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "ExperienceRole" (
  "id" TEXT NOT NULL,
  "experienceId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "type" TEXT,
  "start" TEXT NOT NULL,
  "end" TEXT,
  "desc" TEXT,
  CONSTRAINT "ExperienceRole_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "ExperienceRole_experienceId_fkey" FOREIGN KEY ("experienceId")
    REFERENCES "Experience"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "ExperienceRole_experienceId_idx" ON "ExperienceRole"("experienceId");

CREATE TABLE IF NOT EXISTS "Education" (
  "id" TEXT NOT NULL,
  "school" TEXT NOT NULL,
  "degree" TEXT,
  "start" TEXT NOT NULL,
  "end" TEXT,
  "desc" TEXT,
  "url" TEXT,
  "img" TEXT,
  "position" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Education_pkey" PRIMARY KEY ("id")
);

-- The site reads these tables through Prisma, never through the public Supabase API.
ALTER TABLE "Experience" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ExperienceRole" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Education" ENABLE ROW LEVEL SECURITY;
