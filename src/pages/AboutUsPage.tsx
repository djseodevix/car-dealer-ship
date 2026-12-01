import React, { useState } from 'react';
import { Download, FileText, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { PARTNERS, SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from '../components/DoubleRule';
import { SmartImage } from '../components/SmartImage';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleDownloadDossier = () => {
    const dossierText = [
      'KMAAL MOTERS — OFFICIAL DEALERSHIP PROFILE (2025)',
      '================================================',
      `Creed: ${SHOWROOM_INFO.creed}`,
      'Trade Category: Dealership in New & Used Automobiles',
      `Showroom Address: ${SHOWROOM_INFO.addressWithPostal}`,
      `Hours: ${SHOWROOM_INFO.hoursShort}`,
      '',
      'LEADERSHIP DIRECTORY',
      '--------------------',
      ...PARTNERS.map(
        (p) => `${p.role}: ${p.name} | Cell: ${p.phone} | Focus: ${p.specialization}`
      ),
      '',
      'CORE PROTOCOLS',
      '--------------',
      '01. Inspection Integrity: Full sheet metal, pillars, frame, and engine verification.',
      '02. Civic Compliance: Original excise master file & NADRA biometric transfer support.',
      '03. Market Value: Direct owner-to-buyer discussions with zero hidden margins.',
      '',
      `Coordinates: ${SHOWROOM_INFO.coordinates}`,
      `Google Maps: ${SHOWROOM_INFO.googleMapsUrl}`,
    ].join('\n');

    const blob = new Blob([dossierText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kmaal-Moters-Daska-Profile-2025.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 4000);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Page Hero (Ink Background) */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-secondary-fixed-dim uppercase tracking-widest mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-primary-fixed hover:underline cursor-pointer"
            >
              HOME
            </button>
            <span>/</span>
            <span className="text-inverse-on-surface">ABOUT</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-fixed block mb-1">
                DOC REF: KM-LEDGER-08
              </span>
              <h1 className="font-display font-extrabold text-[36px] sm:text-[44px] leading-[0.96] uppercase tracking-tight text-inverse-on-surface">
                ABOUT KMAAL MOTERS
              </h1>
            </div>
            <div className="font-mono text-[11px] text-secondary-fixed-dim md:text-right">
              LOCATION CODE: DSK-51010
              <br />
              ESTABLISHED SHOWROOM
            </div>
          </div>

          <DoubleRule variant="dark" className="mt-6" />
        </div>
      </section>

      {/* Section 2: Story Section (Warm Bone, Asymmetric 2-Column) */}
      <section className="w-full bg-surface-container-low text-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Pull-Quote */}
            <div className="lg:col-span-5">
              <div className="p-6 bg-surface-container-lowest border border-surface-dim shadow-sm">
                <span className="font-mono text-[10px] uppercase text-outline block mb-2 tracking-wider">
                  SHOWROOM CREED / CODE 01
                </span>
                <p className="font-display font-black text-[38px] sm:text-[44px] italic uppercase text-primary tracking-tight leading-none mb-3">
                  “TRUTH IS OUR WORTH.”
                </p>
                <div className="h-1 w-16 bg-primary-container mb-3" />
                <p className="font-mono text-[11px] text-secondary uppercase">
                  REGISTERED TRADING MOTTO · DASKA, PUNJAB
                </p>
              </div>
            </div>

            {/* Right Column: Dealership Philosophy */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-outline uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>FOUNDATION &amp; PHILOSOPHY</span>
              </div>
              <p className="text-[18px] leading-relaxed text-on-surface">
                Founded at Jinah Chowk on Circular Road in Daska,{' '}
                <strong className="font-display uppercase text-on-surface">Kmaal Moters</strong> was
                established to eliminate ambiguity and hidden compromises from automotive
                transactions in the Sialkot district.
              </p>
              <p className="text-[15px] leading-relaxed text-on-surface">
                We focus exclusively on verified authenticity. Every vehicle admitted to our
                showroom floor undergoes exhaustive checks on original registration files, verified
                tax clearances, and complete biometric ownership transfer validation before exchange.
              </p>
              <p className="text-[15px] leading-relaxed text-on-surface">
                There are no inflated brokerage margins or concealed paint touch-ups. Buyers deal
                directly with owners <strong>Ali Hassan</strong> and{' '}
                <strong>Muhammad Safdar</strong>, securing documented mechanical transparency and
                accountable handshake commitments on every car.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-secondary uppercase tracking-wide">
                <span className="text-on-surface font-medium">REGISTRATION CHECK COMPLETE</span>
                <span aria-hidden="true">·</span>
                <span className="text-on-surface font-medium">PHYSICAL ACCIDENT CHECK</span>
                <span aria-hidden="true">·</span>
                <span className="text-on-surface font-medium">DIRECT DEALERSHIP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Particulars of the Business */}
      <section className="w-full bg-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-6">
            <span className="font-mono text-[10px] uppercase text-outline tracking-wider block">
              OFFICIAL RECORD / SPEC SHEET
            </span>
            <h2 className="font-display font-extrabold text-[28px] uppercase text-on-surface tracking-tight">
              PARTICULARS OF THE BUSINESS
            </h2>
          </div>

          <div className="bg-surface-container-lowest border border-surface-dim shadow-sm p-4 md:p-6">
            <div className="bg-surface-container-high px-4 py-2 flex items-center justify-between mb-4">
              <span className="font-mono text-[11px] uppercase text-on-surface font-semibold">
                FIELD SPECIFICATION
              </span>
              <span className="font-mono text-[11px] uppercase text-on-surface font-semibold">
                RECORDED PARTICULARS
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-low">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  BUSINESS NAME
                </span>
                <span className="font-display font-extrabold text-[20px] uppercase text-on-surface">
                  KMAAL MOTERS
                </span>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-lowest">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  TRADE CATEGORY
                </span>
                <span className="text-[15px] font-semibold text-on-surface">
                  Dealership in New &amp; Used Automobiles
                </span>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-low">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  SHOWROOM ADDRESS
                </span>
                <span className="text-[15px] font-semibold text-on-surface sm:text-right">
                  {SHOWROOM_INFO.addressFull}
                </span>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-lowest">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  CHIEF EXECUTIVE
                </span>
                <div className="sm:text-right">
                  <span className="font-display font-extrabold text-[20px] uppercase text-on-surface">
                    Ali Hassan
                  </span>
                  <a
                    href="tel:03000401681"
                    className="font-mono text-[13px] text-primary hover:underline block tabular-nums"
                  >
                    0300-0401681
                  </a>
                </div>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-low">
                <span className="font-mono text-[11px] uppercase text-secondary">CO-PARTNER</span>
                <div className="sm:text-right">
                  <span className="font-display font-extrabold text-[20px] uppercase text-on-surface">
                    Muhammad Safdar
                  </span>
                  <a
                    href="tel:03007747102"
                    className="font-mono text-[13px] text-primary hover:underline block tabular-nums"
                  >
                    0300-7747102
                  </a>
                </div>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-lowest">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  OPERATING SCHEDULE
                </span>
                <span className="font-mono text-[13px] text-on-surface font-semibold uppercase tabular-nums">
                  {SHOWROOM_INFO.hoursShort}
                </span>
              </div>

              <div className="py-2.5 px-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1 bg-surface-container-low">
                <span className="font-mono text-[11px] uppercase text-secondary">
                  DOCUMENT &amp; TITLE STATUS
                </span>
                <span className="text-[15px] font-semibold text-primary sm:text-right">
                  Original File Verification &amp; Biometric Support Complete
                </span>
              </div>
            </div>

            {/* Ledger Footer Button */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-container-high p-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-outline" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase text-secondary">
                  {downloadedNotice
                    ? 'DEALERSHIP DOSSIER DOWNLOADED'
                    : 'OFFICIAL PROFILE DOSSIER · REVISION 2025'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="w-full sm:w-auto bg-on-surface text-inverse-on-surface hover:bg-primary-container px-4 py-2.5 rounded font-mono text-[13px] uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>DOWNLOAD COMPANY PROFILE</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How We Work (Ink Dark Background) */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col mb-10">
            <span className="font-mono text-[10px] uppercase text-primary-fixed tracking-wider">
              PROCEDURAL PROTOCOL
            </span>
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] uppercase text-inverse-on-surface tracking-tight">
              HOW WE WORK
            </h2>
            <div className="h-1 w-20 bg-primary-container mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 bg-inverse-surface shadow-sm flex flex-col justify-between">
              <div>
                <div className="font-display font-black text-[56px] text-primary-fixed opacity-75 leading-none mb-2 tabular-nums">
                  01
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary-fixed block mb-1">
                  INSPECTION INTEGRITY
                </span>
                <p className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface leading-tight mb-2">
                  Zero Hidden Accidental Defects
                </p>
              </div>
              <p className="text-[15px] text-secondary-fixed-dim leading-relaxed">
                Every vehicle is inspected in person. We test sheet metal, pillars, frame
                integrity, and engine health with total body disclosure before listing.
              </p>
            </div>

            <div className="p-5 bg-inverse-surface shadow-sm flex flex-col justify-between">
              <div>
                <div className="font-display font-black text-[56px] text-primary-fixed opacity-75 leading-none mb-2 tabular-nums">
                  02
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary-fixed block mb-1">
                  CIVIC COMPLIANCE
                </span>
                <p className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface leading-tight mb-2">
                  Direct Document Verification
                </p>
              </div>
              <p className="text-[15px] text-secondary-fixed-dim leading-relaxed">
                Official excise database verification, complete original registration files, verified
                serials, and immediate biometric transfer assistance.
              </p>
            </div>

            <div className="p-5 bg-inverse-surface shadow-sm flex flex-col justify-between">
              <div>
                <div className="font-display font-black text-[56px] text-primary-fixed opacity-75 leading-none mb-2 tabular-nums">
                  03
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary-fixed block mb-1">
                  MARKET VALUE
                </span>
                <p className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface leading-tight mb-2">
                  Direct Pricing, No Added Cut
                </p>
              </div>
              <p className="text-[15px] text-secondary-fixed-dim leading-relaxed">
                No middleman fee inflation. Transparent discussions with owners ensure verified
                real-market rates without hidden commissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Showroom Section */}
      <section className="w-full bg-surface-container py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase text-outline tracking-wider block">
                PHYSICAL FORECOURT
              </span>
              <h2 className="font-display font-extrabold text-[28px] uppercase text-on-surface">
                OUR LOCATION
              </h2>
            </div>
            <div className="font-mono text-[11px] uppercase text-secondary">
              JINAH CHOWK · CIRCULAR ROAD · DASKA
            </div>
          </div>

          <div className="shadow-md bg-surface-container-lowest overflow-hidden border border-surface-dim">
            <div className="relative w-full h-[340px] md:h-[480px]">
              <SmartImage
                src={SHOWROOM_IMAGES.showroomExterior}
                alt="Kmaal Moters Showroom Forecourt at Jinah Chowk, Daska"
                fallbackTitle="Showroom Forecourt · Jinah Chowk, Daska"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-on-surface/90 text-inverse-on-surface px-3 py-1 shadow-sm">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary-fixed">
                  DASKA PREMISES
                </span>
              </div>
            </div>

            <div className="p-4 bg-surface-container-high flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary-container" aria-hidden="true" />
                <span className="font-mono text-[13px] uppercase tracking-wider text-on-surface font-semibold">
                  SHOWROOM FORECOURT · JINAH CHOWK, DASKA
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase text-secondary tabular-nums">
                LAT 32.3243° N / LON 74.3507° E
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Signal Red CTA Band */}
      <section className="w-full bg-primary-container text-on-primary-container py-10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-on-primary-container opacity-90 block mb-1">
                DIRECT INVITATION · WALK-IN AUDIT
              </span>
              <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] uppercase tracking-tight text-white mb-2">
                COME AND SEE THE CARS IN PERSON
              </h2>
              <p className="text-[15px] text-on-primary-container opacity-95 leading-relaxed">
                Visit our open forecourt at Jinah Chowk. Verify paperwork, inspect mechanical
                details, and test drive any automobile with zero sales pressure.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('our-cars')}
                className="bg-surface-container-lowest text-on-surface hover:bg-surface-container-high text-center px-6 py-4 rounded font-mono text-[13px] uppercase tracking-wider transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                VIEW INVENTORY
              </button>
              <a
                href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                className="bg-on-surface text-inverse-on-surface hover:bg-inverse-surface text-center px-6 py-4 rounded font-mono text-[13px] uppercase tracking-wider transition-colors shadow-sm inline-flex items-center justify-center gap-2 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                CALL ALI HASSAN ({SHOWROOM_INFO.primaryPhone})
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
