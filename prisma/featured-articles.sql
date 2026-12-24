-- Lets articles be marked as featured in the admin panel.
-- Safe to run more than once, and safe to run while v1.2.0 is still live.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.3.0.

ALTER TABLE "Article" ADD COLUMN IF NOT EXISTS "featured" BOOLEAN NOT NULL DEFAULT false;
