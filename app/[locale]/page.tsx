import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Emergencies from '@/components/Emergencies';
import Team from '@/components/Team';
import Technology from '@/components/Technology';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

import { setRequestLocale } from 'next-intl/server';
import { locales } from '@/i18n.config';

const belowFoldSectionClass = '[content-visibility:auto] [contain-intrinsic-size:0_2500px]';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Hero />
      <div className={belowFoldSectionClass}><About /></div>
      <div className={belowFoldSectionClass}><Services /></div>
      <div className={belowFoldSectionClass}><Emergencies /></div>
      {/* Team renderizado después para no bloquear LCP */}
      <div className={belowFoldSectionClass}><Team /></div>
      <div className={belowFoldSectionClass}><Technology /></div>
      <Contact />
      <Footer />
    </main>
  );
}
