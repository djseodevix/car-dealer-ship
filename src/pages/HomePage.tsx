import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CarListing, PageId } from '../types';
import {
  CAR_INVENTORY,
  PARTNERS,
  SERVICES_LIST,
  SHOWROOM_IMAGES,
  SHOWROOM_INFO,
  SHOWROOM_VIDEOS,
} from '../data/showroomData';
import { DoubleRule } from '../components/DoubleRule';
import { ShowroomSeal } from '../components/ShowroomSeal';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { serviceKey?: string }) => void;
  onSelectCar: (car: CarListing) => void;
}

const HOME_GALLERY_TILES = [
  {
    badge: 'LOT 01 · FORECOURT',
    colClass: 'md:col-span-7 min-h-[240px]',
    imgClass: 'w-full h-full min-h-[240px] max-h-[320px] object-cover',
    src: SHOWROOM_IMAGES.showroomExterior,
    alt: 'Kmaal Moters showroom exterior and forecourt at Jinah Chowk Daska',
  },
  {
    badge: 'LOT 02 · HILUX REVO',
    colClass: 'md:col-span-5 min-h-[240px]',
    imgClass: 'w-full h-full min-h-[240px] max-h-[320px] object-cover',
    src: SHOWROOM_IMAGES.hiluxRevo,
    alt: 'White Toyota Hilux Revo Double Cabin AUU 076 at Kmaal Moters showroom',
  },
  {
    badge: 'LOT 03 · FORTUNER',
    colClass: 'md:col-span-4 min-h-[200px]',
    imgClass: 'w-full h-full min-h-[200px] max-h-[240px] object-cover',
    src: SHOWROOM_IMAGES.fortuner,
    alt: 'White Toyota Fortuner AHC 033 parked at Kmaal Moters',
  },
  {
    badge: 'LOT 04 · PRADO',
    colClass: 'md:col-span-4 min-h-[200px]',
    imgClass: 'w-full h-full min-h-[200px] max-h-[240px] object-cover',
    src: SHOWROOM_IMAGES.prado,
    alt: 'Toyota Land Cruiser Prado TX/TX-L at Kmaal Moters showroom',
  },
  {
    badge: 'LOT 05 · LEXUS LX',
    colClass: 'md:col-span-4 min-h-[200px]',
    imgClass: 'w-full h-full min-h-[200px] max-h-[240px] object-cover',
    src: SHOWROOM_IMAGES.lexusLx,
    alt: 'Black Lexus LX 570 style SUV at Kmaal Moters Daska',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCar }) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  const featuredCars = CAR_INVENTORY;

  const scrollToLedger = () => {
    const el = document.getElementById('home-ledger-strip');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO (Ink) */}
      <section className="relative w-full bg-on-surface text-inverse-on-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-10 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left (cols 1-7) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
            <span className="font-mono text-[13px] font-medium uppercase text-secondary-fixed-dim tracking-widest">
              DASKA · SIALKOT · PUNJAB
            </span>
            <h1 className="font-display font-black text-[40px] sm:text-[52px] lg:text-[64px] uppercase text-inverse-on-surface leading-[0.92] tracking-[-0.02em]">
              NEW &amp; USED
              <br />
              CARS, <span className="italic">HONESTLY</span>
              <br />
              SOLD.
            </h1>
            <p className="text-[18px] leading-[1.55] text-secondary-fixed-dim max-w-xl">
              Visit our showroom at Jinah Chowk, Circular Road, Daska. See the car. Check the
              documents. Talk to the owners.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('our-cars')}
                className="bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary px-6 py-4 rounded-[2px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                VIEW OUR CARS →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="border border-inverse-on-surface text-inverse-on-surface hover:bg-inverse-on-surface hover:text-on-surface px-6 py-4 rounded-[2px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                VIEW GALLERY
              </button>
            </div>
          </div>

          {/* Right (cols 8-12) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full lg:w-[115%] lg:-mr-12 bg-inverse-surface border border-secondary/40 p-6 sm:p-10 overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SmartImage
                  src={SHOWROOM_IMAGES.showroomExterior}
                  alt="Kmaal Moters Showroom Exterior"
                  fallbackTitle="Kmaal Moters Forecourt"
                  className="w-full h-full object-cover"
                  darkSurface
                />
                <div className="absolute inset-0 bg-on-surface/25 pointer-events-none" />
              </div>
            </div>
            {/* Circular Seal */}
            <ShowroomSeal
              variant="solid"
              className="absolute -bottom-4 -left-2 sm:bottom-4 lg:-left-8 z-20"
            />
          </div>
        </div>

        {/* Bottom edge: Double Rule + SCROLL cue */}
        <div className="w-full pt-4">
          <div className="max-w-7xl mx-auto px-6 pb-2 flex justify-end">
            <button
              type="button"
              onClick={scrollToLedger}
              className="font-mono text-[10px] font-medium uppercase text-secondary-fixed-dim hover:text-inverse-on-surface tracking-widest transition-colors cursor-pointer"
            >
              SCROLL ↓
            </button>
          </div>
          <DoubleRule variant="light" />
        </div>
      </section>

      {/* 2. LEDGER STRIP (Warm Bone) */}
      <section
        id="home-ledger-strip"
        className="w-full bg-surface-container-low border-b border-surface-dim"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-surface-dim">
            <div className="py-6 sm:pr-4 flex flex-col gap-1">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-secondary">
                DEALERSHIP REGION
              </span>
              <span className="font-mono text-[13px] font-medium text-on-surface uppercase">
                DASKA · SIALKOT · PUNJAB
              </span>
            </div>
            <div className="py-6 sm:px-4 flex flex-col gap-1">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-secondary">
                SHOWROOM
              </span>
              <span className="text-[13px] font-medium text-on-surface">
                {SHOWROOM_INFO.addressShort}
              </span>
            </div>
            <div className="py-6 sm:px-4 flex flex-col gap-1">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-secondary">
                HOURS
              </span>
              <span className="font-mono text-[13px] font-medium text-on-surface uppercase tabular-nums">
                MON–SAT · 09:00 AM – 08:00 PM
              </span>
            </div>
            <div className="py-6 sm:pl-4 flex flex-col gap-1">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-secondary">
                CALL
              </span>
              <a
                href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                className="font-mono text-[13px] font-medium text-primary-container hover:text-primary transition-colors tabular-nums"
              >
                {SHOWROOM_INFO.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FRESH ON THE LOT (Paper) */}
      <section className="w-full bg-surface-container-lowest py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] tracking-[-0.01em] uppercase text-on-surface">
              FRESH ON THE LOT
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('our-cars')}
              className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-container hover:text-primary transition-colors text-left sm:text-right cursor-pointer"
            >
              SEE ALL CARS →
            </button>
          </div>

          <DoubleRule variant="light" className="mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <article
                key={car.id}
                className="bg-surface-container-lowest border border-surface-dim flex flex-col hover:border-on-surface transition-colors"
              >
                <div className="relative aspect-[4/3] w-full bg-inverse-surface flex items-center justify-center p-4 border-b border-surface-dim">
                  <span className="absolute top-3 left-3 bg-surface-container-lowest text-on-surface border border-surface-dim px-2 py-0.5 font-mono text-[10px] font-medium uppercase z-10">
                    {car.status}
                  </span>
                  <span className="absolute top-3 right-3 font-mono text-[10px] font-medium uppercase text-inverse-on-surface bg-on-surface/85 px-1.5 py-0.5 z-10 tabular-nums">
                    LISTING {car.listingNumber}
                  </span>
                  <SmartImage
                    src={car.image}
                    alt={car.title}
                    fallbackTitle={car.shortTitle}
                    className="w-full h-48 object-cover"
                    darkSurface
                  />
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-[20px] leading-[1.1] uppercase text-on-surface">
                      {car.shortTitle}
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-secondary uppercase tabular-nums">
                      {car.summarySpecs}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-surface-dim flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-medium uppercase text-primary-container">
                      CALL FOR PRICE
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectCar(car)}
                      className="font-mono text-[11px] font-medium uppercase text-on-surface hover:text-primary-container transition-colors cursor-pointer whitespace-nowrap"
                    >
                      VIEW DETAILS →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STATEMENT SECTION (Ink) */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="space-y-4 max-w-4xl">
            <h2 className="font-display font-black text-[44px] sm:text-[56px] lg:text-[64px] leading-[0.92] tracking-[-0.02em] italic uppercase text-inverse-on-surface">
              TRUTH IS OUR WORTH.
            </h2>
            <p className="text-[18px] leading-[1.55] text-secondary-fixed-dim">
              Every vehicle on our lot is inspected in person, documented in full, and priced
              without hidden margins.
            </p>
          </div>
          <ShowroomSeal variant="outline" className="border-inverse-on-surface" />
        </div>
      </section>

      {/* 5. ABOUT TEASER (Warm Bone, Asymmetric) */}
      <section className="w-full bg-surface-container-low py-10 border-b border-surface-dim">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left narrow column: Ruled ledger card */}
          <div className="lg:col-span-5 bg-surface-container-lowest border border-surface-dim">
            <div className="px-4 py-2 border-b border-surface-dim bg-surface-container">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface">
                LEADERSHIP LEDGER
              </span>
            </div>
            <div className="divide-y divide-surface-dim">
              {PARTNERS.map((partner) => (
                <div key={partner.id} className="p-4 flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-secondary">
                    {partner.role}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-extrabold text-[20px] uppercase text-on-surface">
                      {partner.name.toUpperCase()}
                    </span>
                    <a
                      href={partner.telHref}
                      className="font-mono text-[13px] font-medium text-primary-container hover:text-primary transition-colors tabular-nums"
                    >
                      {partner.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right wide column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary">
              ABOUT KMAAL MOTERS
            </span>
            <p className="text-[18px] leading-[1.55] text-on-surface">
              Located at Jinah Chowk on Circular Road, Daska, Kmaal Moters deals in all types of
              new and used cars for buyers across Sialkot District and Punjab.
            </p>
            <p className="text-[15px] leading-[1.5] text-secondary">
              We believe buying a car should feel like reading a clear ledger: original
              registration files, verified mileage, honest paint and body disclosure, and direct
              conversation with the people who stand behind the keys.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about-us')}
              className="pt-2 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-container hover:text-primary transition-colors cursor-pointer"
            >
              OUR STORY →
            </button>
          </div>
        </div>
      </section>

      {/* 6. SERVICES INDEX (Paper) */}
      <section className="w-full bg-surface-container-lowest py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between pb-4">
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] tracking-[-0.01em] uppercase text-on-surface">
              SERVICES INDEX
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-container hover:text-primary transition-colors cursor-pointer"
            >
              ALL SERVICES →
            </button>
          </div>

          <DoubleRule variant="light" className="mb-4" />

          <div className="divide-y divide-surface-dim">
            {SERVICES_LIST.map((service) => (
              <button
                key={service.code}
                type="button"
                onClick={() => onNavigate('services')}
                className="w-full text-left py-6 flex flex-col md:flex-row md:items-center justify-between gap-2 group cursor-pointer"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-[13px] font-medium text-secondary tabular-nums">
                    {service.code}
                  </span>
                  <span className="font-display font-extrabold text-[22px] sm:text-[28px] leading-[1.05] uppercase text-on-surface group-hover:text-primary-container transition-colors">
                    {service.homeTitle}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[15px] text-secondary">{service.homeSummary}</span>
                  <span className="font-mono text-[13px] text-on-surface group-hover:text-primary-container transition-colors">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY MOSAIC (Ink) */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between pb-6">
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] tracking-[-0.01em] uppercase text-inverse-on-surface">
              SHOWROOM GALLERY
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-fixed hover:text-inverse-on-surface transition-colors cursor-pointer"
            >
              OPEN GALLERY →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {HOME_GALLERY_TILES.map((tile) => (
              <button
                key={tile.badge}
                type="button"
                onClick={() => onNavigate('gallery')}
                className={`${tile.colClass} relative bg-inverse-surface border border-secondary/40 flex items-center justify-center p-6 group overflow-hidden cursor-pointer text-left`}
              >
                <span className="absolute top-3 left-3 border border-secondary/40 bg-on-surface/85 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-inverse-on-surface z-10">
                  {tile.badge}
                </span>
                <SmartImage
                  src={tile.src}
                  alt={tile.alt}
                  fallbackTitle={tile.badge}
                  className={`${tile.imgClass} group-hover:scale-[1.02] transition-transform duration-300`}
                  darkSurface
                />
              </button>
            ))}
          </div>

          {/* Showroom Videos */}
          <div className="mt-8 pt-8 border-t border-secondary/30">
            <div className="flex items-center justify-between pb-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary-fixed-dim">
                SHOWROOM WALKTHROUGH VIDEOS
              </span>
              <span className="font-mono text-[10px] uppercase text-secondary-fixed-dim tabular-nums">
                {SHOWROOM_VIDEOS.length} VIDEOS
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SHOWROOM_VIDEOS.slice(0, 3).map((vid) => (
                <div
                  key={vid.id}
                  className="bg-inverse-surface border border-secondary/40 flex flex-col overflow-hidden"
                >
                  <div className="px-3 py-2 border-b border-secondary/30 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-inverse-on-surface">
                      {vid.badge}
                    </span>
                  </div>
                  <video
                    muted
                    controls
                    preload="metadata"
                    poster={vid.poster}
                    aria-label={vid.alt}
                    title={vid.title}
                    className="w-full aspect-video object-cover bg-black"
                  >
                    <source src={vid.src} type="video/mp4" />
                  </video>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. VISIT US (Warm Bone) */}
      <section className="w-full bg-surface-container-low py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Heading + Ruled particulars ledger */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] tracking-[-0.01em] uppercase text-on-surface">
              COME SEE THE CARS IN PERSON.
            </h2>

            <div className="bg-surface-container-lowest border border-surface-dim divide-y divide-surface-dim">
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary">
                  ADDRESS
                </span>
                <span className="text-[15px] text-on-surface sm:text-right">
                  {SHOWROOM_INFO.addressFull}
                </span>
              </div>
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary">
                  PHONES
                </span>
                <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                  {SHOWROOM_INFO.primaryPhone} / {SHOWROOM_INFO.secondaryPhone}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                className="bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary px-6 py-4 rounded-[2px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                TAP TO CALL
              </a>
              <a
                href={SHOWROOM_INFO.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-on-surface text-on-surface hover:bg-on-surface hover:text-inverse-on-surface px-6 py-4 rounded-[2px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors inline-flex items-center gap-2"
              >
                WHATSAPP
              </a>
            </div>
          </div>

          {/* Right: Static map frame with interactive reveal */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <DoubleRule variant="light" />
            <div className="relative w-full h-72 border border-surface-dim bg-surface-container overflow-hidden flex items-center justify-center">
              <SmartImage
                src={SHOWROOM_IMAGES.homeMap}
                alt="Showroom Location Map for Jinah Chowk, Circular Road, Daska"
                fallbackTitle="Jinah Chowk, Daska Map"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-on-surface/20 pointer-events-none" />

              {!mapLoaded ? (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="relative z-10 bg-surface-container-lowest border border-on-surface text-on-surface px-4 py-2 rounded-[2px] font-mono text-[13px] font-medium uppercase tracking-[0.06em] hover:bg-on-surface hover:text-inverse-on-surface transition-colors cursor-pointer"
                >
                  LOAD SHOWROOM MAP
                </button>
              ) : (
                <div className="relative z-10 bg-on-surface/95 text-inverse-on-surface p-4 max-w-sm border border-primary-container shadow-lg mx-4">
                  <div className="font-mono text-[11px] uppercase text-primary-fixed tracking-wider mb-1">
                    JINAH CHOWK, DASKA · 32.3297° N, 74.3500° E
                  </div>
                  <p className="text-[13px] text-secondary-fixed-dim">
                    Circular Road corner plot, opposite commercial axis. Direct access from
                    Sialkot &amp; Wazirabad Bypass.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href={SHOWROOM_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-container hover:bg-primary text-on-primary-container px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors"
                    >
                      OPEN GOOGLE MAPS →
                    </a>
                    <button
                      type="button"
                      onClick={() => setMapLoaded(false)}
                      className="font-mono text-[11px] uppercase text-secondary-fixed-dim hover:text-inverse-on-surface cursor-pointer"
                    >
                      HIDE
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <a
                href={SHOWROOM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-container hover:text-primary inline-flex items-center gap-1 transition-colors"
              >
                <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
                GET DIRECTIONS →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
