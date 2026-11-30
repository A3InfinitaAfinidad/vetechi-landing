'use client';

import { BUSINESS_DATA } from '@/utils/constants';
import { Clock, MapPin, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SiWhatsapp } from 'react-icons/si';

export default function Contact() {
  const isEs = useLocale() === 'es';
  const t = useTranslations('contact');
  const message = isEs
    ? 'Hola VETECHI, deseo solicitar atención para mi mascota. ¿Podrían indicarme la disponibilidad?'
    : 'Hello VETECHI, I would like to request care for my pet. Could you please let me know your availability?';

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-accent-500" />
            <p className="font-subtitle font-bold text-accent-900 uppercase text-sm">
              {isEs ? 'Contacto' : 'Contact'}
            </p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-3">
            {isEs ? 'Solicita atención veterinaria' : 'Request veterinary care'}
          </h2>
          <p className="text-lg text-text max-w-3xl">
            {isEs
              ? 'Escríbenos para consultar disponibilidad. El equipo confirmará la atención según el servicio solicitado.'
              : 'Message us to check availability. The team will confirm care based on the service you need.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div className="rounded-3xl bg-dark-900 p-8 sm:p-10 text-white shadow-xl">
            <h3 className="text-2xl font-display font-bold mb-4">
              {isEs ? 'Habla con nuestro equipo' : 'Talk to our team'}
            </h3>
            <p className="text-white/80 leading-relaxed mb-8">
              {isEs
                ? 'La consulta general es por orden de llegada. La Dra. Arantxa y la Dra. Kate atienden con cita previa; cardiología y especies no convencionales se ofrecen en jornadas especiales.'
                : 'General consultations are by walk-in. Dr. Arantxa and Dr. Kate see patients by appointment; cardiology and non-traditional species care are available during special sessions.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${BUSINESS_DATA.whatsapp}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-primary-700 px-6 py-3 font-bold text-white transition-colors hover:bg-primary-600"
              >
                <SiWhatsapp size={20} aria-hidden="true" />
                {isEs ? 'Solicitar atención por WhatsApp' : 'Request care on WhatsApp'}
              </a>
              <a
                href={BUSINESS_DATA.phoneHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                <Phone size={19} aria-hidden="true" />
                {isEs ? 'Llamar' : 'Call'}
              </a>
            </div>
            <p className="mt-4 text-sm text-white/70">{BUSINESS_DATA.phone}</p>
            <div className="mt-8 border-t border-white/15 pt-6">
              <h4 className="mb-4 text-sm font-bold text-accent-400">
                {t('stepsHeading')}
              </h4>
              <ol className="space-y-3">
                {t.raw('steps').map((step: string, index: number) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-7 rounded-3xl border border-gray-200 bg-gray-50 p-8 sm:p-10">
            <div className="flex gap-4">
              <MapPin className="text-primary-800 shrink-0 mt-1" size={24} aria-hidden="true" />
              <div>
                <h3 className="font-subtitle font-bold text-dark-900 mb-2">{isEs ? 'Ubicación' : 'Location'}</h3>
                <p className="text-text">{isEs ? BUSINESS_DATA.address.es : BUSINESS_DATA.address.en}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                  <a href={BUSINESS_DATA.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-primary-800 hover:underline">
                    {isEs ? 'Ver en Google Maps' : 'View on Google Maps'} →
                  </a>
                  <a
                    href={`https://waze.com/ul?q=${encodeURIComponent(`${BUSINESS_DATA.fullName}, ${BUSINESS_DATA.address.es}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-primary-700 px-3 text-primary-800 transition-colors hover:bg-primary-50"
                  >
                    {isEs ? 'Abrir en Waze' : 'Open in Waze'}
                  </a>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="text-primary-800 shrink-0 mt-1" size={24} aria-hidden="true" />
              <div>
                <h3 className="font-subtitle font-bold text-dark-900 mb-2">{isEs ? 'Horario presencial' : 'In-person hours'}</h3>
                <div className="space-y-1 text-text">
                  {(isEs ? BUSINESS_DATA.hours.es : BUSINESS_DATA.hours.en).map((hours) => <p key={hours}>{hours}</p>)}
                </div>
                <p className="mt-3 text-sm font-bold text-primary-800">
                  {isEs ? BUSINESS_DATA.afterHoursEmergency.es : BUSINESS_DATA.afterHoursEmergency.en}
                </p>
                <a href={BUSINESS_DATA.phoneHref} className="inline-flex min-h-[44px] items-center gap-2 text-primary-800 font-bold">
                  <Phone size={16} aria-hidden="true" />{BUSINESS_DATA.phone}
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-subtitle font-bold text-dark-900 mb-2">Instagram</h3>
              <a href={BUSINESS_DATA.social.instagram} target="_blank" rel="noopener noreferrer" className="text-primary-800 font-semibold hover:underline">@vetechic4</a>
            </div>
          </div>
        </div>

        <div className="relative h-72 overflow-hidden rounded-3xl bg-[#E8EDE9] shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/optimized/map-bg.webp" alt={isEs ? 'Mapa de ubicación aproximada' : 'Approximate location map'} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1B3B2F]/30 to-[#C5A77A]/20 p-4">
            <a href={BUSINESS_DATA.googleMaps} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white/90 px-8 py-4 text-center font-bold text-[#1B3B2F] shadow-lg hover:bg-white">
              {isEs ? 'Abrir ubicación en Google Maps' : 'Open location in Google Maps'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
