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
        'es-PA': `${SITE_URL}/es/privacy/`,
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
            <p><strong>Responsable del tratamiento:</strong> {BUSINESS_DATA.fullName}, en {BUSINESS_DATA.address.es}. Contacto: <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>. Esta política describe los datos que compartas voluntariamente al contactar a VETECHI por WhatsApp o teléfono. Este sitio no tiene formularios de contacto y no carga herramientas de analítica.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Datos y finalidad</h2>
            <p>Al escribir o llamar, puedes compartir tu nombre, número de contacto, información necesaria sobre tu mascota y el motivo de la consulta. VETECHI utiliza esos datos para responderte, coordinar la modalidad y disponibilidad del servicio y gestionar la atención que solicitas. Comparte solo la información necesaria y evita enviar datos personales de otras personas.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Canales externos y conservación</h2>
            <p>Si eliges WhatsApp, se abrirá ese servicio y tú decides qué información enviar. WhatsApp procesa la comunicación conforme a sus propias políticas. VETECHI conservará la información recibida durante el tiempo necesario para responder, coordinar o documentar la atención solicitada y durante los plazos exigidos por las obligaciones aplicables.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Tus derechos y contacto</h2>
            <p>Puedes solicitar acceso, rectificación, cancelación u oposición al tratamiento de tus datos personales, así como ejercer el derecho de portabilidad cuando corresponda y otros derechos reconocidos por la Ley 81 de 2019. Para presentar una solicitud o hacer una consulta de privacidad, comunícate con VETECHI por <a href={BUSINESS_DATA.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> o llama al <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>. Podemos pedir información razonable para identificar la solicitud.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Analítica y enlaces externos</h2>
            <p>Este sitio no carga Google Analytics ni otra herramienta de analítica. Los enlaces a WhatsApp, Instagram, Google Maps y Waze abren servicios externos sujetos a sus propias políticas.</p>
          </>
        ) : (
          <>
            <p><strong>Data controller:</strong> {BUSINESS_DATA.fullName}, at {BUSINESS_DATA.address.en}. Contact: <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>. This policy describes information you voluntarily share when contacting VETECHI through WhatsApp or by phone. This website has no contact forms and does not load analytics tools.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Data and purpose</h2>
            <p>When you message or call, you may share your name, contact number, information needed about your pet and the reason for your inquiry. VETECHI uses that information to respond, coordinate service availability and arrangements, and manage the care you request. Share only what is needed and avoid sending other people’s personal information.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">External channels and retention</h2>
            <p>If you choose WhatsApp, that service opens and you decide what information to send. WhatsApp processes the communication under its own policies. VETECHI retains information for as long as needed to respond, coordinate or document the requested care and for any period required by applicable obligations.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Your rights and contact</h2>
            <p>You may request access, rectification, cancellation or objection regarding your personal data, as well as portability where applicable and other rights recognized by Panama’s Law 81 of 2019. To submit a request or ask a privacy question, contact VETECHI on <a href={BUSINESS_DATA.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or call <a href={BUSINESS_DATA.phoneHref}>{BUSINESS_DATA.phone}</a>. We may request reasonable information to identify the request.</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Analytics and external links</h2>
            <p>This website does not load Google Analytics or another analytics tool. Links to WhatsApp, Instagram, Google Maps and Waze open external services subject to their own policies.</p>
          </>
        )}
      </div>
    </main>
  );
}
