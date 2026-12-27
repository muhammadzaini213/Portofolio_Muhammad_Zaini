-- Adds the images of the first ten certificates (public/images/certificates).
-- Safe to run more than once: images set in the admin panel are never replaced.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.4.1.

UPDATE "Certificate" SET "img" = '/images/certificates/' || "id" || '.webp'
WHERE "img" IS NULL AND "id" IN (
  'it-today-game-today-2026',
  'udemy-game-optimisation',
  'codelamp-game-direction',
  'gdgoc-unsri-spawn-point',
  'udemy-games-ai-unity',
  'redy-gimersia-inspire-2025',
  'dicoding-dasar-ai',
  'dicoding-backend-pemula',
  'dicoding-aws-cloud',
  'dicoding-dasar-javascript'
);
