-- Adds the project icon, shown in the software list. Icons are uploaded in the admin panel.
-- Safe to run more than once: existing rows are never changed.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.7.0.

ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "icon" TEXT;
