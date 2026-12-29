import { About } from '@/components/About';
import { Articles } from '@/components/Articles';
import { Certificates } from '@/components/Certificates';
import { Contacts } from '@/components/Contacts';
import { Education } from '@/components/Education';
import { Experience } from '@/components/Experience';
import { Featured } from '@/components/Featured';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { groupByCategory } from '@/lib/category';
import { ARTICLE_ORDER, CERTIFICATE_ORDER, EDUCATION_ORDER, EXPERIENCE_ORDER, PROJECT_ORDER, ROLE_ORDER } from '@/lib/order';
import { currentMonth } from '@/lib/period';
import { prisma } from '@/lib/prisma';

// Dibuat ulang tiap hari, supaya lama jabatan yang masih berjalan ikut bertambah
export const revalidate = 86400;

export default async function Home() {
  // Ambil semua data dari database secara paralel
  const [siteConfig, profile, projects, articles, certificates, experience, education] = await Promise.all([
    prisma.siteConfig.findUnique({ where: { id: 1 } }),
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.project.findMany({ orderBy: PROJECT_ORDER }),
    prisma.article.findMany({
      where: { published: true },
      orderBy: ARTICLE_ORDER,
    }),
    prisma.certificate.findMany({ orderBy: CERTIFICATE_ORDER }),
    prisma.experience.findMany({
      orderBy: EXPERIENCE_ORDER,
      include: { roles: { orderBy: ROLE_ORDER } },
    }),
    prisma.education.findMany({ orderBy: EDUCATION_ORDER }),
  ]);

  const [games, software, websites] = groupByCategory(projects).map((group) => group.items);

  return (
    <main className="bg-primary text-white">
      <Navbar
        hasExperience={experience.length > 0}
        hasEducation={education.length > 0}
        hasWebsites={websites.length > 0}
        hasCertificates={certificates.length > 0}
        hasArticles={articles.length > 0}
      />
      <Hero siteConfig={siteConfig} />
      <About siteConfig={siteConfig} profile={profile} />
      <Experience experience={experience} now={currentMonth()} />
      <Education education={education} />
      <Featured title="Featured Game" projects={games} />
      <Projects id="work" eyebrow="Archive" title="Games" projects={games} />
      <div id="software">
        <Featured title="Featured Software" projects={software} />
        <Projects
          eyebrow="Open Source & Tools"
          title="Software"
          projects={software}
          allHref="/projects#software"
          layout="list"
        />
      </div>
      {websites.length > 0 && (
        <div id="websites">
          <Featured title="Featured Website" projects={websites} browser />
          <Projects eyebrow="On the Web" title="Websites" projects={websites} allHref="/projects#website" layout="browser" />
        </div>
      )}
      <Certificates certificates={certificates} />
      <Articles articles={articles} />
      <Contacts profile={profile} />
      <Footer />
    </main>
  );
}

