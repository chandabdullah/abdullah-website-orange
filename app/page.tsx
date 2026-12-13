import { SiteProvider } from '@/components/SiteProvider';
import { Header, GridOverlay } from '@/components/layout/Header';
import { PointerEffects } from '@/components/effects/PointerEffects';
import { Hero } from '@/components/hero/Hero';
import { Work } from '@/components/work/Work';
import { Rules } from '@/components/sections/Rules';
import { Impact, PathSection, Writing, Contact, Footer } from '@/components/sections/Sections';
import { NumbersDialog, EndDialog } from '@/components/dialogs/Dialogs';
import { site } from '@/content/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  worksFor: { '@type': 'Organization', name: site.company, url: site.companyUrl },
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.links.linkedin, site.links.github, site.links.stackoverflow, site.links.x],
};

export default function Home() {
  return (
    <SiteProvider>
      <a className="skip" href="#managed">Skip to the work</a>
      <GridOverlay />
      <PointerEffects />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Rules />
        <Impact />
        <PathSection />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <NumbersDialog />
      <EndDialog />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </SiteProvider>
  );
}
