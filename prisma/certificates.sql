-- Adds the certificates table and the first ten certificates.
-- Safe to run more than once: existing rows are never changed.
-- (Certificates deleted in the admin panel come back if you run it again.)
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.4.0.

CREATE TABLE IF NOT EXISTS "Certificate" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "issuer" TEXT NOT NULL,
  "category" TEXT NOT NULL DEFAULT 'game',
  "issued" TEXT NOT NULL,
  "expires" TEXT,
  "credentialId" TEXT,
  "url" TEXT,
  "img" TEXT,
  "position" INTEGER NOT NULL DEFAULT 0,
  "homeDisplay" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Certificate_pkey" PRIMARY KEY ("id")
);

-- The site reads this table through Prisma, never through the public Supabase API.
ALTER TABLE "Certificate" ENABLE ROW LEVEL SECURITY;

INSERT INTO "Certificate" ("id", "title", "issuer", "category", "issued", "expires", "credentialId", "url", "homeDisplay", "position") VALUES
('it-today-game-today-2026', 'Finalist of Game Today 2026', 'IT TODAY IPB', 'event', '2026-10', NULL, '462/IT TODAY/HIMALKOM/X/2026', NULL, true, 1),
('udemy-game-optimisation', 'The Ultimate Guide to Video Game Optimisation', 'Udemy', 'game', '2026-06', NULL, 'UC-a4e0d145-5495-441d-a767-b90d279f9651', 'https://www.udemy.com/certificate/UC-a4e0d145-5495-441d-a767-b90d279f9651/', true, 2),
('codelamp-game-direction', 'Game Direction Fundamentals - for Beginner Game Developers', 'Codelamp Indonesia', 'game', '2026-05', NULL, '1652/CD/W/V/2026', 'https://codelamp.id/verify-certificate/1652/CD/W/V/2026', true, 3),
('gdgoc-unsri-spawn-point', 'Peserta Game Jam - Spawn Point: Shape Your Own Game', 'Google Developer Group on Campus: Universitas Sriwijaya', 'event', '2026-04', NULL, '0530/GDGoC-UNSRI/SE/IV/2026', NULL, true, 4),
('udemy-games-ai-unity', 'The Beginner''s Guide to Games AI with Unity 6.2+', 'Udemy', 'game', '2026-04', NULL, 'UC-e65283d0-8429-47d0-b0c1-91dda5a8d8ac', 'https://ude.my/UC-e65283d0-8429-47d0-b0c1-91dda5a8d8ac', true, 5),
('redy-gimersia-inspire-2025', 'Peserta GIMERSIA Inspire 2025', 'REDY Indonesia', 'event', '2025-12', NULL, NULL, NULL, true, 6),
('dicoding-dasar-ai', 'Belajar Dasar AI', 'Dicoding Indonesia', 'software', '2024-12', '2027-12', '53XEQ8Q1YXRN', 'https://www.dicoding.com/certificates/53XEQ8Q1YXRN', false, 7),
('dicoding-backend-pemula', 'Belajar Back-End Pemula dengan JavaScript', 'Dicoding Indonesia', 'software', '2024-12', '2027-12', '81P24Y79JZOY', 'https://www.dicoding.com/certificates/81P24Y79JZOY', false, 8),
('dicoding-aws-cloud', 'Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)', 'Dicoding Indonesia', 'software', '2024-12', '2027-12', 'MRZMYM893ZYQ', 'https://www.dicoding.com/certificates/MRZMYM893ZYQ', false, 9),
('dicoding-dasar-javascript', 'Belajar Dasar Pemrograman JavaScript', 'Dicoding Indonesia', 'software', '2024-11', '2027-11', '2VX34L6G4ZYQ', 'https://www.dicoding.com/certificates/2VX34L6G4ZYQ', false, 10)
ON CONFLICT ("id") DO NOTHING;
