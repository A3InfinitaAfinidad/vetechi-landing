import type { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n.config';
import '../globals.css';
import Navbar from '@/components/Navbar';
import WhatsAppButton from '@/components/WhatsAppButton';
import { BUSINESS_DATA, SITE_URL, TEAM, VISITING_SPECIALISTS } from '@/utils/constants';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2E7D32',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs
    ? 'Hospital Veterinario Chiriquí - VETECHI | David, Panamá'
    : 'Hospital Veterinario Chiriquí - VETECHI | David, Panama';
  const description = isEs
    ? 'Atención presencial: lunes a sábado, 8:00 a.m.–10:00 p.m.; domingos, 10:00 a.m.–3:00 p.m. Fuera del horario presencial, llama al +507 6330-3291 por una urgencia.'
    : 'In-person hours: Monday to Saturday, 8:00 AM–10:00 PM; Sunday, 10:00 AM–3:00 PM. After in-person hours, call +507 6330-3291 for emergencies.';
  const pageUrl = `${SITE_URL}/${locale}/`;

  return {
    title,
    description,
    icons: {
      icon: '/images/logo/favicon.svg',
    },
    metadataBase: new URL(SITE_URL),
    openGraph: {
      type: 'website',
      locale: isEs ? 'es_PA' : 'en_PA',
      url: pageUrl,
      title,
      description,
      siteName: BUSINESS_DATA.fullName,
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: isEs
            ? 'Hospital Veterinario Chiriquí - VETECHI'
            : 'Veterinary Hospital Chiriquí - VETECHI',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og-image.jpg'],
    },
    alternates: {
      canonical: pageUrl,
      languages: {
        'es-PA': `${SITE_URL}/es/`,
        en: `${SITE_URL}/en/`,
        'x-default': `${SITE_URL}/es/`,
      },
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as typeof locales[number])) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const isEs = locale === 'es';
  const pageUrl = `${SITE_URL}/${locale}/`;
  const pageId = `${pageUrl}#webpage`;
  const locationId = `${pageUrl}#location`;
  const pageTitle = isEs
    ? 'Hospital Veterinario Chiriquí - VETECHI | David, Panamá'
    : 'Hospital Veterinario Chiriquí - VETECHI | David, Panama';
  const pageDescription = isEs
    ? 'Hospital veterinario en David, Chiriquí, con atención para pequeñas, grandes especies y animales no convencionales. Horario local de Panamá (UTC-5); urgencias fuera de horario por llamada.'
    : 'Veterinary hospital in David, Chiriquí, caring for small and large animals and non-traditional species. Panama local time (UTC-5); after-hours emergencies by phone.';
  const specialties = isEs
    ? [
        ...TEAM.map((member) => member.specialtyEs),
        ...VISITING_SPECIALISTS.map((specialist) => specialist.specialtyEs),
      ]
    : [
        ...TEAM.map((member) => member.specialtyEn),
        ...VISITING_SPECIALISTS.map((specialist) => specialist.specialtyEn),
      ];

  const schemaOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        "url": pageUrl,
        "name": pageTitle,
        "description": pageDescription,
        "inLanguage": isEs ? 'es-PA' : 'en',
        "mainEntity": { "@id": pageUrl }
      },
      {
        "@type": ["VeterinaryCare", "LocalBusiness"],
        "@id": pageUrl,
        "name": BUSINESS_DATA.fullName,
        "url": pageUrl,
        "telephone": BUSINESS_DATA.phone,
        "sameAs": [BUSINESS_DATA.social.instagram],
        "description": pageDescription,
        "knowsAbout": specialties,
        "knowsLanguage": ['es-PA', 'en'],
        "areaServed": {
          "@type": "City",
          "name": isEs ? 'David, Chiriquí, Panamá' : 'David, Chiriquí, Panama'
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Antigua vía a Boquete, cerca de Farmacia Liz",
          "addressLocality": "David",
          "addressRegion": "Chiriquí",
          "addressCountry": "PA"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "08:00",
            "closes": "22:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "10:00",
            "closes": "15:00"
          }
        ],
        "location": { "@id": locationId }
      },
      {
        "@type": "Place",
        "@id": locationId,
        "name": BUSINESS_DATA.fullName,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Antigua vía a Boquete, cerca de Farmacia Liz",
          "addressLocality": "David",
          "addressRegion": "Chiriquí",
          "addressCountry": "PA"
        },
        "hasMap": BUSINESS_DATA.googleMaps
      },
      ...TEAM.map(member => ({
        "@type": "Person",
        "name": member.name,
        "jobTitle": "Veterinarian",
        "worksFor": {
          "@id": pageUrl
        }
      }))
    ]
  };

  return (
    <html lang={isEs ? 'es-PA' : 'en'} suppressHydrationWarning translate="no">
      <head>
        <link rel="icon" href="/images/logo/favicon.svg" />
        <link rel="apple-touch-icon" href="/images/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
          suppressHydrationWarning
        />
      </head>
      <body
        className="bg-white text-text antialiased"
        suppressHydrationWarning
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
