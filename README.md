<div align="left">

# Zaini Portfolio

**Personal portfolio and admin panel for a Unity game and software developer — projects, articles and site settings managed from one dashboard.**

</div>

[![Next.js](https://img.shields.io/badge/Next.js-fed001?style=for-the-badge&logo=nextdotjs&logoColor=1a1a00)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-2d2d2d?style=for-the-badge&logo=react&logoColor=fed001)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-fed001?style=for-the-badge&logo=typescript&logoColor=1a1a00)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-2d2d2d?style=for-the-badge&logo=prisma&logoColor=fed001)](https://www.prisma.io)
[![Supabase](https://img.shields.io/badge/Supabase-fed001?style=for-the-badge&logo=supabase&logoColor=1a1a00)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-2d2d2d?style=for-the-badge&logo=tailwindcss&logoColor=fed001)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Vercel-fed001?style=for-the-badge&logo=vercel&logoColor=1a1a00)](https://vercel.com)
[![License](https://img.shields.io/badge/License-2d2d2d?style=for-the-badge&logo=opensourceinitiative&logoColor=fed001)](#license)

## Preview

<p align="center">
  <img src="public/images/screenshots/home.png" width="100%" alt="Hero and about sections" />
</p>

> Live at [zaini.web.id](https://zaini.web.id) — hero and about sections.

## Features

**Project showcase:** Projects store Markdown content, role, cover image, optional icon and external link — featured and home-display flags control where each project appears. A category separates games, software and websites, each with its own section and its own page at `/projects/category/…`.

**Article publishing:** Articles have slug, summary, optional label and thumbnail, body, draft/publish toggle and timestamps — served at `/articles/[slug]`.

**Certificates:** Each certificate has an issuer, dates, credential ID, verify link and optional image — listed with category filters at `/certificates`, with up to six chosen for the home page, in at most two rows.

**Experience and education:** Each place holds one or more stages with their own role, type, dates and description — shown as a timeline with the total time spent there. Education lists schools with degree and dates. A section stays hidden until it has an entry.

**Admin panel:** `/admin` routes edit projects, articles, certificates, experience, education and site settings — protected by Supabase JWT with `user.app_metadata.role === "admin"`.

**Featured entries:** Games, software, websites and articles each have their own featured card — the first one marked in the admin panel shows on the home page.

**Separate lists:** Games, software and websites each have their own page in the admin sidebar.

**Quick toggles:** Featured and front page are checkboxes in the project and certificate lists, saved as soon as they are ticked, with a count for each section.

**Drag and drop order:** Games, software, websites, articles, certificates, experience and education are sorted by dragging rows in the admin panel, or with the arrow keys — the public pages follow the same order.

**Rich text editor:** TipTap editor stores content as Markdown in PostgreSQL — HTML from the editor and Markdown are both rendered on the public site.

**CV download:** Profile stores a CV PDF URL in Supabase Storage — `/api/cv/download` redirects to the direct file.

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/muhammadzaini213/Portofolio_Muhammad_Zaini.git

# 2. Enter the project directory
cd Portofolio_Muhammad_Zaini

# 3. Install dependencies
npm install

# 4. Create the .env file with the variables below
touch .env

# 5. Generate the Prisma client
npx prisma generate

# 6. Seed the database with initial data
npx prisma db seed
```

| Variable | Required | Use |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string for Prisma |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL for auth and storage |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key for client and server auth |

> Node.js 26 is set in `package.json` engines.

## Usage

```bash
# 1. Start the development server
npm run dev

# 2. Build for production (runs prisma generate first)
npm run build

# 3. Start the production server
npm run start

# 4. Lint the codebase
npm run lint

# 5. Re-seed the database
npx prisma db seed
```

> Development server runs at `http://localhost:3000`. Admin routes live under `/admin`.

## Data models

| Type | Content | Fields |
|---|---|---|
| `SiteConfig` | Singleton hero, about section and articles intro | `heroTitle`, `heroSubtitle`, `aboutText`, `aboutSubtext`, `profileImg`, `articlesIntro` |
| `Project` | Portfolio project | `id`, `slug`, `title`, `role`, `desc`, `content`, `img`, `icon`, `link`, `category`, `position`, `featured`, `homeDisplay`, `createdAt` |
| `Article` | Blog article | `id`, `slug`, `title`, `label`, `desc`, `img`, `content`, `position`, `published`, `featured`, `createdAt`, `updatedAt` |
| `Certificate` | Course or event certificate | `id`, `title`, `issuer`, `category`, `issued`, `expires`, `credentialId`, `url`, `img`, `position`, `homeDisplay`, `createdAt` |
| `Experience` | Place worked at | `id`, `organization`, `location`, `url`, `img`, `position`, `createdAt`, `roles` |
| `ExperienceRole` | One stage at a place | `id`, `experienceId`, `title`, `type`, `start`, `end`, `desc` |
| `Education` | School or university | `id`, `school`, `degree`, `start`, `end`, `desc`, `url`, `img`, `position`, `createdAt` |
| `Profile` | Singleton contact links and CV files | `email`, `itchioUrl`, `githubUrl`, `linkedinUrl`, `cvPdfUrl`, `portfolioPdf` |
| `SiteMetadata` | Singleton SEO and social preview settings | `title`, `description`, `siteUrl`, `ogImage`, `twitterImage`, `whatsappImage`, `googleVerifyId` |

> `SiteConfig`, `Profile` and `SiteMetadata` are singleton rows with `id = 1`.

## Project structure

```text
Portofolio_Muhammad_Zaini/
├── app/                           # Next.js App Router pages and routes
│   ├── admin/                     # Protected admin panel
│   │   ├── projects/              # Project list, create and edit
│   │   ├── articles/              # Article list, create and edit
│   │   ├── certificates/          # Certificate list, create and edit
│   │   ├── experience/            # Places and their stages
│   │   ├── education/             # Education list, create and edit
│   │   └── settings/              # Site, profile and metadata forms
│   ├── api/                       # Auth logout and CV download routes
│   ├── articles/                  # Public article list and detail
│   ├── certificates/              # Public certificate list
│   ├── projects/                  # Public project list and detail
│   ├── login/                     # Supabase login page
│   ├── not-found.tsx              # 404 page
│   ├── sitemap.ts                 # Sitemap generated from the database
│   └── layout.tsx                 # Fonts, metadata and analytics
├── components/                    # Public UI components
│   └── admin/Editor.tsx           # TipTap Markdown editor
├── lib/                           # Prisma client, slug and upload helpers
├── utils/supabase/                # Browser, server and middleware clients
├── prisma/                        # Schema and seed file
├── public/images/                 # Project, article, certificate and preview images
├── proxy.ts                       # Re-exports Supabase middleware
└── next.config.ts                 # Image domains configuration
```

## Middleware

Middleware lives at `utils/supabase/middleware.ts` — not the root `middleware.ts`. `proxy.ts` re-exports it.

```text
Request → proxy.ts → utils/supabase/middleware.ts
  /admin/* + no user       → redirect /login
  /admin/* + non-admin     → redirect /
  /admin/* + admin role    → allow
```

> Admin access requires `user.app_metadata.role === "admin"` in the Supabase JWT.

## Storage

Uploads go to the `portfolio-assets` bucket in Supabase Storage through `lib/upload.ts`. The helper returns public URLs directly.

## Deployment

> Upgrading an existing database to v1.1.0: run `prisma/software.sql` in the Supabase SQL editor **before** deploying. It adds the `category` column and the software projects, and can be run more than once.
>
> Upgrading to v1.2.0: run `prisma/ordering.sql` the same way. It adds the `position` columns.
>
> Upgrading to v1.3.0: run `prisma/featured-articles.sql` the same way. It adds the `featured` column for articles.
>
> Upgrading to v1.4.0: run `prisma/certificates.sql` the same way. It adds the `Certificate` table and the first ten certificates.
>
> Upgrading to v1.4.1: run `prisma/certificate-images.sql` the same way. It adds the images of those certificates.
>
> Upgrading to v1.5.0: run `prisma/experience-education.sql` the same way. It adds the empty `Experience`, `ExperienceRole` and `Education` tables.
>
> Upgrading to v1.7.0: run `prisma/project-icon.sql` the same way. It adds the `icon` column for projects.
>
> Upgrading to v1.8.0: run `prisma/article-thumbnail.sql` the same way. It adds the `img` column for articles.
>
> Upgrading to v1.9.0: run `prisma/article-label.sql` the same way. It adds the article label and the intro of the articles page.

Deploy on Vercel and set the three environment variables in the project settings.

> `npm run build` runs `prisma generate && next build` — the Prisma client is generated before the Next.js build.

## License

Proprietary — see [LICENSE](LICENSE).

## Connect

[![GitHub](https://img.shields.io/badge/GitHub-2d2d2d?style=for-the-badge&logo=github&logoColor=fed001)](https://github.com/muhammadzaini213)
[![itch.io](https://img.shields.io/badge/itch.io-fed001?style=for-the-badge&logo=itchdotio&logoColor=1a1a00)](https://lordzaini.itch.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-2d2d2d?style=for-the-badge&logo=linkedin&logoColor=fed001)](https://www.linkedin.com/in/muhammad-zaini-a8582b306)
