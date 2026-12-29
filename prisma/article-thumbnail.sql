-- Adds the article thumbnail, uploaded in the admin panel.
-- Safe to run more than once: existing rows are never changed.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.8.0.

ALTER TABLE "Article" ADD COLUMN IF NOT EXISTS "img" TEXT;
