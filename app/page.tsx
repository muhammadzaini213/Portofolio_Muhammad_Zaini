import { About } from '@/components/About';
import { Articles } from '@/components/Articles';
import { Contacts } from '@/components/Contacts';
import { Featured } from '@/components/Featured';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { ARTICLE_ORDER, PROJECT_ORDER } from '@/lib/order';
import { prisma } from '@/lib/prisma';

export default async function Home() {
  // Ambil semua data dari database secara paralel
  const [siteConfig, profile, projects, articles] = await Promise.all([
    prisma.siteConfig.findUnique({ where: { id: 1 } }),
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({ orderBy: PROJECT_ORDER }),
    prisma.article.findMany({
      where: { published: true },
      orderBy: ARTICLE_ORDER,
    }),
  ]);

  const software = projects.filter((p) => p.category === 'software');
  const games = projects.filter((p) => p.category !== 'software');

  return (
    <main className="bg-primary text-white">
      <Navbar />
      <Hero siteConfig={siteConfig} />
      <About siteConfig={siteConfig} profile={profile} />
      <Featured title="Featured Project" projects={games} />
      <Projects id="work" eyebrow="Archive" title="Other Projects" projects={games} />
      <div id="software">
        <Featured title="Featured Software" projects={software} />
        <Projects
          eyebrow="Open Source & Tools"
          title="Software"
          projects={software}
          allHref="/projects#software"
        />
      </div>
      <Articles articles={articles} />
      <Contacts profile={profile} />
      <Footer />
    </main>
  );
}

