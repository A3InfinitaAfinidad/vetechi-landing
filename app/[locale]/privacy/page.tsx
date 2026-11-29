import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { locales } from '@/i18n.config';
import { BUSINESS_DATA, SITE_URL } from '@/utils/constants';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs ? 'Política de privacidad | VETECHI' : 'Privacy policy | VETECHI';
  const description = isEs
    ? 'Información sobre contacto por WhatsApp o llamada y el uso de analítica en el sitio de VETECHI.'
    : 'Information about contacting VETECHI by WhatsApp or phone and analytics on this website.';
  const pageUrl = `${SITE_URL}/${locale}/privacy/`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        es: `${SITE_URL}/es/privacy/`,
        en: `${SITE_URL}/en/privacy/`,
        'x-default': `${SITE_URL}/es/privacy/`,
      },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      locale: isEs ? 'es_PA' : 'en_PA',
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEs = locale === 'es';

  return (
    <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto bg-white min-h-screen">
      <h1 className="text-4xl font-display font-bold text-dark-900 mb-8">
        {isEs ? 'Política de Privacidad' : 'Privacy Policy'}
      </h1>
      <div className="prose prose-lg text-text">
        {isEs ? (
          <>
            <p>Este sitio no incluye formularios de contacto ni herramientas de analítica. No recopilamos datos mediante formularios en la web.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Contacto por WhatsApp o llamada</h2>
            <p>Al elegir WhatsApp, el enlace abre una conversación con VETECHI en la aplicación o servicio de WhatsApp. La información que compartas allí será tratada por WhatsApp y por VETECHI conforme a sus prácticas y políticas. Si prefieres, puedes llamar al <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>.</p>
            <p>No incluyas información que no sea necesaria para tu consulta. El equipo confirmará disponibilidad y modalidad de atención por esos canales.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Analítica y cookies</h2>
            <p>Este sitio no carga Google Analytics ni otra herramienta de analítica. Los enlaces externos, como WhatsApp, Instagram y Google Maps, aplican sus propias políticas de privacidad.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Consultas</h2>
            <p>Para preguntas sobre privacidad, comunícate con VETECHI por WhatsApp o llamada al <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>.</p>
          </>
        ) : (
          <>
            <p>This website does not include contact forms or analytics tools. We do not collect data through website forms.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Contact by WhatsApp or phone</h2>
            <p>If you choose WhatsApp, the link opens a conversation with VETECHI in the WhatsApp application or service. Information you share there is handled by WhatsApp and VETECHI under their respective practices and policies. You may call <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a> instead.</p>
            <p>Please do not share information that is not needed for your inquiry. The team will confirm availability and care arrangements through those channels.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Analytics and cookies</h2>
            <p>This website does not load Google Analytics or another analytics tool. External links, including WhatsApp, Instagram and Google Maps, are subject to their own privacy policies.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Questions</h2>
            <p>For privacy questions, contact VETECHI on WhatsApp or by calling <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>.</p>
          </>
        )}
      </div>
    </main>
  );
}
