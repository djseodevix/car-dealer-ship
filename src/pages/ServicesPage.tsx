import React from 'react';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { PARTNERS, SERVICES_LIST, SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from '../components/DoubleRule';
import { SmartImage } from '../components/SmartImage';

interface ServicesPageProps {
  onNavigate: (page: PageId, options?: { serviceKey?: string }) => void;
}

const CONTEXT_PHOTOS = [
  {
    src: SHOWROOM_IMAGES.servicesShowroom,
    eyebrow: 'LOT AUDIT',
    title: 'SHOWROOM INVENTORY',
    alt: 'Modern car dealership showroom exterior in Daska Sialkot with polished sedans',
  },
  {
    src: SHOWROOM_IMAGES.servicesPaintCheck,
    eyebrow: 'METHODOLOGY',
    title: 'PAINT & SEALS CHECK',
    alt: 'Automotive diagnostic specialist using electronic paint depth gauge on sedan fender',
  },
  {
    src: SHOWROOM_IMAGES.servicesExciseDocs,
    eyebrow: 'LEGAL INTEGRITY',
    title: 'BIOMETRIC EXCISE CHECK',
    alt: 'Vehicle registration book, biometric slips, and keys on dealership desk',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Top Document Metadata Strip */}
      <section className="w-full bg-surface-container-high py-1.5 text-on-surface">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
              REGISTER REF: KM/SRV-2025
            </span>
            <span className="font-mono text-[10px] text-secondary">|</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface">
              DASKA MUNICIPALITY CHOWK
            </span>
          </div>
          <div className="font-mono text-[10px] uppercase text-on-surface font-semibold tabular-nums">
            VERIFICATION DESK OPEN 09:00 - 20:00
          </div>
        </div>
      </section>

      {/* Editorial Ledger Header Block */}
      <section className="w-full bg-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <DoubleRule variant="light" className="mb-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
                <span className="text-primary-container font-semibold">
                  SECTION 08.6 · DIRECTORY
                </span>
                <span className="text-secondary">· DEALERSHIP DISPATCH</span>
              </div>
              <h1 className="font-display font-black text-[44px] sm:text-[64px] leading-[0.92] uppercase italic text-on-surface tracking-tighter">
                SERVICES INDEX
              </h1>
              <p className="text-[18px] leading-[1.55] text-secondary max-w-2xl">
                Automotive brokerage, physical inspection, and verification conducted with document
                honesty. Every transaction registered at our Circular Road premises.
              </p>
            </div>

            <div className="lg:col-span-4 bg-surface-container p-4 rounded flex flex-col justify-between border border-surface-dim">
              <span className="font-mono text-[10px] uppercase text-secondary">
                OPERATIONAL JURISDICTION
              </span>
              <p className="font-display font-extrabold text-[20px] leading-[1.1] uppercase text-on-surface mt-1">
                SIALKOT · GUJRANWALA · GUJRAT REGION
              </p>
              <div className="mt-4 pt-2 border-t border-surface-dim flex justify-between items-center text-secondary">
                <span className="font-mono text-[10px] uppercase">DIRECT DEALERSHIP DESK</span>
                <a
                  href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                  className="font-mono text-[11px] font-semibold text-primary-container hover:text-primary tabular-nums"
                >
                  {SHOWROOM_INFO.primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Ledger Services Rows */}
      <section className="w-full bg-surface pb-10">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          {/* Ledger Header Bar */}
          <div className="hidden md:grid grid-cols-12 gap-6 px-4 py-2 bg-on-surface text-inverse-on-surface font-mono text-[11px] uppercase tracking-wider">
            <div className="col-span-1">CODE</div>
            <div className="col-span-4">SERVICE TITLE &amp; OPERATIONAL SCOPE</div>
            <div className="col-span-5">LEDGER PARTICULARS &amp; DELIVERABLES</div>
            <div className="col-span-2 text-right">ACTION DISPATCH</div>
          </div>

          {SERVICES_LIST.map((service) => (
            <article
              key={service.code}
              className="bg-surface-container-lowest hover:bg-surface-container-low transition-colors rounded p-4 lg:p-6 shadow-sm border border-surface-dim"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Code Column */}
                <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-between">
                  <span
                    className={`font-display font-black text-[52px] sm:text-[64px] italic leading-none tabular-nums ${
                      service.code === '01' || service.code === '04'
                        ? 'text-primary-container'
                        : 'text-on-surface'
                    }`}
                  >
                    {service.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-secondary lg:mt-2">
                    {service.categoryCode}
                  </span>
                </div>

                {/* Title & Scope */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase">
                    <span className="text-secondary">CLASSIFICATION ·</span>
                    <span className="text-primary-container font-semibold">
                      {service.classification}
                    </span>
                  </div>
                  <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] leading-[1.05] uppercase italic text-on-surface">
                    {service.title}
                  </h2>
                  <p className="text-[15px] leading-[1.5] text-secondary">{service.description}</p>
                </div>

                {/* Deliverables Ledger */}
                <div className="lg:col-span-5 bg-surface-container p-4 rounded space-y-1.5">
                  {service.rows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`flex flex-col sm:flex-row justify-between gap-2 py-1 ${
                        idx < service.rows.length - 1 ? 'border-b border-surface-dim' : ''
                      }`}
                    >
                      <span className="font-mono text-[10px] uppercase text-secondary shrink-0">
                        {row.label}
                      </span>
                      <span
                        className={`text-[13px] font-semibold sm:text-right ${
                          row.highlight
                            ? 'font-mono text-[10px] text-primary-container font-bold uppercase'
                            : 'text-on-surface'
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Dispatch */}
                <div className="lg:col-span-2 flex flex-col justify-center items-start lg:items-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact-us', { serviceKey: service.contactServiceKey })
                    }
                    className={`w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded font-mono text-[13px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      service.isPrimaryAction
                        ? 'bg-primary-container text-on-primary-container hover:bg-primary'
                        : 'bg-on-surface text-inverse-on-surface hover:bg-primary-container'
                    }`}
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`tel:${service.phone}`}
                    className="font-mono text-[10px] text-secondary hover:text-primary-container uppercase transition-colors"
                  >
                    {service.actionSubLabel} · CALL
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Physical Showroom Context Photographic Strip */}
      <section className="w-full bg-surface-container-high py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTEXT_PHOTOS.map((photo) => (
              <div
                key={photo.title}
                className="relative overflow-hidden rounded bg-surface-container h-64 group shadow-sm"
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface via-on-surface/20 to-transparent opacity-85" />
                <div className="absolute bottom-0 left-0 p-4 text-inverse-on-surface">
                  <span className="font-mono text-[10px] uppercase text-primary-fixed">
                    {photo.eyebrow}
                  </span>
                  <p className="font-display font-extrabold text-[20px] uppercase italic">
                    {photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Ink Statement CTA Section */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <DoubleRule variant="dark" className="mb-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary-fixed">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>DIRECT EXECUTIVE ASSISTANCE</span>
              </div>
              <h2 className="font-display font-black text-[40px] sm:text-[56px] lg:text-[64px] uppercase italic tracking-tighter leading-[0.94] text-inverse-on-surface">
                TELL US WHAT YOU ARE LOOKING FOR
              </h2>
              <p className="text-[18px] leading-[1.55] text-secondary-fixed-dim max-w-xl">
                Whether securing a zero-meter delivery, examining a pristine Japanese import, or
                releasing equity from your current automobile, speak directly to our showroom
                principals.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-secondary-fixed-dim font-mono text-[11px]">
                <span className="uppercase">SHOWROOM ADDRESS:</span>
                <span className="text-inverse-on-surface">
                  Jinah Chowk, Circular Road, Daska, Sialkot
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-inverse-surface p-6 rounded space-y-4">
              <span className="font-mono text-[10px] uppercase text-secondary-fixed-dim tracking-wider block">
                DIRECT CONTACT TERMINALS
              </span>

              {PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="p-3 bg-on-surface rounded flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase text-secondary-fixed-dim block">
                      {partner.role}
                    </span>
                    <p className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface">
                      {partner.name}
                    </p>
                    <span className="font-mono text-[11px] text-primary-fixed tabular-nums">
                      {partner.phone}
                    </span>
                  </div>
                  <a
                    href={partner.telHref}
                    title={`Call ${partner.name}`}
                    aria-label={`Call ${partner.name}`}
                    className="shrink-0 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary p-2.5 rounded transition-colors"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              ))}

              <div className="pt-1 flex justify-between items-center text-secondary-fixed-dim font-mono text-[10px]">
                <span className="uppercase">PHYSICAL LOT INSPECTION</span>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="uppercase text-primary-fixed hover:text-inverse-on-surface transition-colors cursor-pointer"
                >
                  BOOK A VISIT →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
