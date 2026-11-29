'use client';

import { TECHNOLOGY } from '@/utils/constants';
import { Activity, ClipboardList, Eye, HeartPulse, Microscope, Scan, Stethoscope, Zap } from 'lucide-react';
import { useLocale } from 'next-intl';

const iconMap: Record<string, React.ElementType> = {
  Microscope,
  HeartPulse,
  Scan,
  Activity,
  Eye,
  Stethoscope,
  Zap,
  ClipboardList,
};

export default function Technology() {
  const locale = useLocale();
  const isEs = locale === 'es';
  const techs = isEs ? TECHNOLOGY.es : TECHNOLOGY.en;
  const title = isEs ? 'Herramientas para el diagnóstico y cuidado' : 'Tools for diagnosis and care';
  const subtitle = isEs
    ? 'Pruebas y procedimientos que ayudan al equipo veterinario a evaluar cada caso y orientar la atención.'
    : 'Tests and procedures that help the veterinary team assess each case and guide care.';

  return (
    <section id="tecnologia" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-accent-500"></div>
            <p className="font-subtitle font-bold text-accent-900 uppercase text-sm">
              {isEs ? 'Tecnología y Diagnóstico' : 'Technology & Diagnostics'}
            </p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-dark-900 mb-3">
            {title}
          </h2>
          <p className="text-lg text-text max-w-2xl">
            {subtitle}
          </p>
        </div>

        {/* Technology Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {techs.map((tech) => {
            const IconComponent = iconMap[tech.icon];
            return (
              <div
                key={tech.title}
                className="bg-primary-50/40 p-6 rounded-2xl hover:shadow-xl transition-all duration-500 border border-primary-100 hover:border-primary-200 group"
              >
                <div className="text-4xl mb-4 text-primary-600 transition-transform duration-500 group-hover:scale-110">
                  {IconComponent && <IconComponent size={36} strokeWidth={1.5} />}
                </div>
                <h3 className="text-base font-subtitle font-bold text-dark-900 mb-2">
                  {tech.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
