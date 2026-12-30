-- Adds the article label and the intro of the articles page, both edited in the admin panel.
-- Existing rows start with the texts the site already showed. Safe to run more than once.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.9.0.

ALTER TABLE "Article" ADD COLUMN IF NOT EXISTS "label" TEXT DEFAULT 'Technical Writing';
ALTER TABLE "Article" ALTER COLUMN "label" DROP DEFAULT;

ALTER TABLE "SiteConfig" ADD COLUMN IF NOT EXISTS "articlesIntro" TEXT
  DEFAULT 'Thoughts on gameplay architecture, AI systems, and technical lessons learned from game development.';
ALTER TABLE "SiteConfig" ALTER COLUMN "articlesIntro" DROP DEFAULT;
