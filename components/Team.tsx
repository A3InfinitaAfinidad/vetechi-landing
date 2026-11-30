'use client';

import { BUSINESS_DATA, TEAM, VISITING_SPECIALISTS } from '@/utils/constants';
import { useLocale } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';

export default function Team() {
  const locale = useLocale();
  const isEs = locale === 'es';

  // Mapeo de nombres a archivos de imagen
  const teamImageMap: { [key: string]: string } = {
    'Dr. Harmodio Arcia': '/images/optimized/team/harmodio-arcia.webp',
    'Dra. Kate Hernández': '/images/optimized/team/kate-hernandez.webp',
    'Dra. Arantxa Santamaría': '/images/optimized/team/arantxa-santamaria.webp',
    'Dr. Juan José Gallardo': '/images/optimized/team/juan-jose-gallardo.webp',
  };

  return (
    <section id="equipo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-accent-500"></div>
            <p className="font-subtitle font-bold text-accent-900 uppercase text-sm">
              {isEs ? 'Nuestro Equipo' : 'Our Team'}
            </p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-3">
            {isEs ? 'Nuestro Equipo Médico' : 'Our Medical Team'}
          </h2>
          <p className="text-lg text-text">
            {isEs ? 'Atención para pequeñas y grandes especies' : 'Care for small and large animals'}
          </p>
        </div>
        
        {/* Main Team - Flip Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {TEAM.map((member) => (
            <TeamMemberCard 
              key={member.name}
              member={member} 
              teamImageMap={teamImageMap} 
              isEs={isEs} 
            />
          ))}
        </div>

        {/* Visiting Specialists */}
        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
          <h3 className="text-2xl font-subtitle font-bold text-dark-900 mb-8 text-center">
            {isEs ? 'Especialistas Visitantes' : 'Visiting Specialists'}
          </h3>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {VISITING_SPECIALISTS.map((specialist) => (
              <div
                key={specialist.name}
                className="bg-white p-6 rounded-lg text-center border border-gray-100"
              >
                <p className="font-subtitle font-bold text-dark-900">{specialist.name}</p>
                <p className="text-sm text-primary-800 mt-1">
                  {isEs ? specialist.specialtyEs : specialist.specialtyEn}
                </p>
                <p className="text-xs text-gray-500 mt-3">
                  {isEs ? 'Jornadas especiales programadas · con cita previa' : 'Scheduled special sessions · by appointment'}
                </p>
                <a
                  href={`${BUSINESS_DATA.whatsapp}?text=${encodeURIComponent(isEs ? `Hola VETECHI, deseo consultar la próxima jornada de ${specialist.name} (${specialist.specialtyEs}).` : `Hello VETECHI, I would like to ask about the next session with ${specialist.name} (${specialist.specialtyEn}).`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary-700 px-4 py-2 text-sm font-bold text-white hover:bg-primary-600"
                >
                  {isEs ? 'Consultar próxima jornada' : 'Ask about the next session'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamMemberCard({ member, teamImageMap, isEs }: { member: typeof TEAM[number], teamImageMap: Record<string, string>, isEs: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const cardId = useId();
  const triggerId = `${cardId}-trigger`;
  const panelId = `${cardId}-panel`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const focusCloseOnOpenRef = useRef(false);
  const restoreFocusOnCloseRef = useRef(false);
  const supportsHover =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    if (isOpen && focusCloseOnOpenRef.current) {
      closeButtonRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current && restoreFocusOnCloseRef.current) {
      triggerRef.current?.focus();
    }

    wasOpenRef.current = isOpen;
    focusCloseOnOpenRef.current = false;
    restoreFocusOnCloseRef.current = false;
  }, [isOpen]);

  const openCard = (moveFocus: boolean) => {
    focusCloseOnOpenRef.current = moveFocus;
    setIsOpen(true);
  };

  const closeCard = () => {
    restoreFocusOnCloseRef.current =
      panelRef.current?.contains(document.activeElement) ?? false;
    setIsOpen(false);
  };

  return (
    <div
      className="card-glassmorphism overflow-hidden rounded-[2rem]"
      onMouseEnter={() => {
        if (supportsHover) {
          openCard(triggerRef.current === document.activeElement);
        }
      }}
      onMouseLeave={() => {
        if (supportsHover) closeCard();
      }}
    >
      <button
        id={triggerId}
        ref={triggerRef}
        type="button"
        className={`group relative block aspect-[3/4] min-h-[560px] w-full overflow-hidden rounded-[2rem] border border-gray-100 text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-accent-500${isOpen ? ' sr-only' : ''}`}
        onClick={() => openCard(true)}
        aria-label={`${isEs ? 'Ver ficha profesional de' : 'View professional profile for'} ${member.name}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        tabIndex={isOpen ? -1 : 0}
      >
        {teamImageMap[member.name] ? (
          <Image
            src={teamImageMap[member.name]}
            alt={member.name}
            fill
            loading="lazy"
            decoding="async"
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ objectPosition: 'center 10%' }}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600 text-5xl">
            👨‍⚕️
          </span>
        )}

        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#1B3B2F]/95 via-[#1B3B2F]/40 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 z-10 p-4 text-left sm:p-5">
          <span className="mb-1 block break-words font-display text-lg font-bold text-white [overflow-wrap:anywhere] sm:text-xl">
            {member.name}
          </span>
          <span className="block break-words text-xs font-bold leading-snug tracking-[0.06em] text-accent-500 [overflow-wrap:anywhere] sm:text-sm">
            {isEs ? member.specialtyEs : member.specialtyEn}
          </span>
          <span className="mt-3 block text-xs font-semibold text-white/80">
            {isEs ? 'Ver ficha profesional →' : 'View professional profile →'}
          </span>
        </span>
      </button>
      <div
        id={panelId}
        ref={panelRef}
        aria-labelledby={triggerId}
        className={`${isOpen ? 'flex' : 'hidden'} team-card-reveal min-h-[560px] flex-col gap-5 rounded-[2rem] border-2 border-accent-500/30 bg-[#1B3B2F] px-5 py-6 text-white sm:px-6`}
      >
        <div className="space-y-5">
          <span className="inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-accent-100">
            {isEs ? 'Ficha Profesional' : 'Professional Profile'}
          </span>

          <div>
            <h3 className="break-words font-display text-xl font-bold leading-tight [overflow-wrap:anywhere] sm:text-2xl">
              {member.name}
            </h3>
            <p className="mt-2 break-words text-xs font-bold uppercase leading-snug tracking-[0.06em] text-accent-100 [overflow-wrap:anywhere] sm:text-sm">
              {isEs ? member.specialtyEs : member.specialtyEn}
            </p>
          </div>

          <div className="border-t border-white/15 pt-4">
            <p className="mb-4 break-words text-sm leading-relaxed text-white/80 [overflow-wrap:anywhere]">
              {isEs ? member.bioEs : member.bioEn}
            </p>
            <p className="break-words text-sm italic leading-relaxed text-white/80 [overflow-wrap:anywhere]">
              &ldquo;{member.quote}&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-auto flex items-start gap-3 border-t border-white/15 pt-4">
          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C5A77A]" />
          <p className="break-words text-[11px] font-bold uppercase leading-snug tracking-[0.08em] text-white/70 [overflow-wrap:anywhere]">
            {member.experience} {isEs ? 'DE TRAYECTORIA' : 'EXPERIENCE'}
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          className="mt-1 min-h-11 self-start rounded-lg border border-white/25 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
          onClick={closeCard}
        >
          {isEs ? 'Volver a la foto' : 'Back to photo'}
        </button>
      </div>
    </div>
  );
}
