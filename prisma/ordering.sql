-- Adds the manual order used by drag and drop in the admin panel.
-- Safe to run more than once, and safe to run while v1.1.0 is still live.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.2.0.

ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "position" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Article" ADD COLUMN IF NOT EXISTS "position" INTEGER NOT NULL DEFAULT 0;
