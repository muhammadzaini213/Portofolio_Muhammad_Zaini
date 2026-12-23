-- Adds the project category and the first software projects.
-- Safe to run more than once: existing rows are never changed.
-- Live database: paste into the Supabase SQL editor BEFORE deploying v1.1.0.

ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "category" TEXT NOT NULL DEFAULT 'game';

INSERT INTO "Project" ("id", "slug", "title", "role", "desc", "content", "img", "link", "category", "featured", "homeDisplay", "createdAt") VALUES
('software-portable-keyboard', 'portable-keyboard', 'Portable Keyboard', 'Android · Kotlin',
 'A small, offline Android keyboard that feels familiar, without the bloat. Extras come as separate plugins.',
 '<p>Portable Keyboard is an Android keyboard with <strong>no internet permission, no account, no ads and no analytics</strong>. It is plain Kotlin with framework views, so the APK is about 390 KB, most of it word lists.</p><h2>Highlights</h2><ul><li>Suggestions in Indonesian and English at the same time, from word lists on the phone</li><li>Learns new words locally, with an off switch and a clear button</li><li>One-handed mode, adjustable key height and a tablet layout</li><li>Works with TalkBack</li><li>Emoji, clipboard history and swipe typing are optional plugins</li></ul><p>It runs on Android 5.0 and newer, and is open source under GPL-3.0.</p>',
 '/images/projects/portable-keyboard.webp', 'https://muhammadzaini213.github.io/Portable-Keyboard/', 'software', false, true, '2026-12-23 00:26:28'),
('software-filekit', 'filekit', 'FileKit', 'Android & Desktop · Kotlin, Rust, Tauri',
 'A light file manager that also compresses, converts and edits images, PDFs, audio, video and archives.',
 '<p>FileKit puts everyday file work in one small app: manage, compress and convert files <strong>on the device itself</strong>. The Android app is plain Kotlin and the desktop app is built with Tauri 2.</p><h2>Highlights</h2><ul><li>Convert and compress images, PDFs, audio and video, by quality level or target size</li><li>Make, merge and edit PDFs</li><li>Rename many files at once, with a preview and undo</li><li>Long jobs run in the background with progress, cancel and history</li><li>English and Indonesian, light and dark</li></ul><p>It is open source under GPL-3.0.</p>',
 '/images/projects/filekit.webp', 'https://muhammadzaini213.github.io/Portable-FileKit/', 'software', false, true, '2026-12-20 14:29:28'),
('software-keydeck', 'keydeck', 'KeyDeck', 'Android & Desktop · Kotlin, Rust, Tauri',
 'Turns an Android phone into a PC keyboard, touchpad, second screen, audio player and gamepad.',
 '<p>KeyDeck gives an old Android phone a second life as a remote for the PC. Install the receiver on the computer, scan the QR code, and the phone becomes an input device.</p><h2>Highlights</h2><ul><li>Keyboard, touchpad and absolute touch input</li><li>H.264 screen stream and PC audio on the phone</li><li>Gamepad mode, switchable without disconnecting</li><li>Pairing by QR code, with traffic encrypted using AES-256-GCM</li><li>Receiver for Windows, macOS and Linux, written in Rust</li></ul><p>It is open source under GPL-3.0.</p>',
 '/images/projects/keydeck.webp', 'https://muhammadzaini213.github.io/Portable-Keydeck/', 'software', false, true, '2026-12-19 23:40:04'),
('software-aerial-analytics-platform', 'aerial-analytics-platform', 'Aerial Analytics Platform', 'Team Project · Rust, TypeScript, Tauri',
 'A desktop platform that processes and analyzes RGB aerial imagery from standard drones, extended through plugins.',
 '<p>Aerial Analytics Platform is a desktop workbench for drone imagery, built by a team. It organizes flight sessions, shows them on a map, and runs analyses as <strong>isolated plugins</strong>, so new capabilities do not touch the core system.</p><h2>Highlights</h2><ul><li>Projects and flight sessions with a map explorer and areas of interest</li><li>Plugin-based analysis, such as tree detection and vegetation condition</li><li>Dashboards and HTML reports</li><li>Built with Rust, Tauri, React and SQLite</li></ul><p>It is open source under GPL-3.0.</p>',
 '/images/projects/aerial-analytics-platform.webp', 'https://lambdasz.github.io/Aerial-Analytics-Platform/', 'software', false, true, '2026-12-13 18:35:53'),
('software-ship-traffic', 'ship-traffic', 'Masalembo Ship Traffic', 'Team Project · Python, Image Processing',
 'Detects and counts ships in the Masalembo corridor from Sentinel-1 satellite radar images.',
 '<p>A digital image processing project by a team of three at Institut Teknologi Kalimantan. It finds ships in <strong>Sentinel-1 radar images</strong> of the Java Sea, using 12 acquisitions from July to December 2026.</p><h2>Highlights</h2><ul><li>CFAR and Otsu detection written from scratch</li><li>Shape and contrast features, measured in meters and decibels</li><li>Confirmation on the VH channel to remove false alarms</li><li>Checked against 295 hand-labelled points: F1 of 0.95 on the separate test set</li></ul>',
 '/images/projects/ship-traffic.webp', 'https://muhammadzaini213.github.io/Ship-Traffic/', 'software', false, true, '2026-11-23 11:55:50')
ON CONFLICT ("slug") DO NOTHING;
