import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  Shield,
  ShieldCheck,
  Video,
  ZoomIn,
  Clock,
} from 'lucide-react';
import { GalleryCategory, GalleryItem, PageId } from '../types';
import { GALLERY_ITEMS, SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from '../components/DoubleRule';
import { SmartImage } from '../components/SmartImage';

interface GalleryPageProps {
  onSelectGalleryItem: (item: GalleryItem) => void;
  onNavigate: (page: PageId) => void;
}

const WALKTHROUGH_FRAMES = [
  {
    src: SHOWROOM_IMAGES.showroomWalkthrough,
    cam: 'DASKA CAM 01 · MAIN FLOOR',
    caption: 'Showroom interior floor · Clean tiled bay & lighting inspection',
  },
  {
    src: SHOWROOM_IMAGES.showroomExterior,
    cam: 'DASKA CAM 02 · FORECOURT',
    caption: 'Circular Road exterior forecourt · Multi-brand ready stock',
  },
  {
    src: SHOWROOM_IMAGES.servicesPaintCheck,
    cam: 'DASKA CAM 03 · DIAGNOSTIC BAY',
    caption: 'Electronic paint gauge & chassis seal inspection',
  },
  {
    src: SHOWROOM_IMAGES.fortuner,
    cam: 'DASKA CAM 04 · VIP BAY',
    caption: 'SUV & 4x4 showroom lineup · Unregistered & certified stock',
  },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onSelectGalleryItem,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [metricsVisible, setMetricsVisible] = useState(true);
  const [isPlayingTour, setIsPlayingTour] = useState(false);
  const [tourSeconds, setTourSeconds] = useState(12);

  useEffect(() => {
    if (!isPlayingTour) return;
    const interval = window.setInterval(() => {
      setTourSeconds((prev) => (prev >= 30 ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlayingTour]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    return {
      all: GALLERY_ITEMS.length,
      lot: GALLERY_ITEMS.filter((i) => i.category === 'lot').length,
      sedans: GALLERY_ITEMS.filter((i) => i.category === 'sedans').length,
      suvs: GALLERY_ITEMS.filter((i) => i.category === 'suvs').length,
    };
  }, []);

  const currentFrameIndex = Math.floor((tourSeconds / 30) * WALKTHROUGH_FRAMES.length) % WALKTHROUGH_FRAMES.length;
  const activeFrame = WALKTHROUGH_FRAMES[currentFrameIndex];
  const progressPercent = Math.min(100, Math.round((tourSeconds / 30) * 100));
  const paddedSeconds = tourSeconds < 10 ? `0${tourSeconds}` : `${tourSeconds}`;

  return (
    <div className="flex flex-col w-full">
      {/* Top Ledger Status Bar */}
      <div className="w-full bg-surface-container-high py-1.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1">
          <div className="flex items-center gap-2 font-mono text-[10px] text-secondary uppercase tracking-widest">
            <span>ARCHIVE REF: KM-DASKA-8.5</span>
            <span className="text-surface-dim">/</span>
            <span>CURRENT LOT RECORDS</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px] text-on-surface uppercase tabular-nums">
            <span className="hidden sm:inline">COORDINATES: {SHOWROOM_INFO.coordinates}</span>
            <span className="text-surface-dim hidden sm:inline">|</span>
            <span className="text-primary-container font-semibold">
              {counts.all} VERIFIED RECORDS AVAILABLE
            </span>
          </div>
        </div>
      </div>

      {/* Hero Header Section */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-6 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary-container bg-surface-container px-2.5 py-1">
              <Camera className="w-3.5 h-3.5" aria-hidden="true" />
              <span>VISUAL LEDGER · DASKA LOT</span>
            </div>
            <h1 className="font-display font-black text-[44px] sm:text-[64px] leading-[0.92] uppercase tracking-tight text-on-surface">
              SHOWROOM GALLERY
            </h1>
            <p className="text-[18px] leading-[1.55] text-secondary">
              Photographic record of vehicles, showroom floor, and customer handovers at Jinah
              Chowk, Daska.
            </p>
          </div>

          {/* Ledger Stats Block */}
          <div className="bg-surface-container-lowest border border-surface-dim p-4 shadow-sm w-full lg:w-80 shrink-0">
            <div className="font-mono text-[10px] uppercase text-secondary tracking-widest">
              FACILITY STATUS
            </div>
            <div className="font-display font-extrabold text-[20px] uppercase text-on-surface mt-1">
              OPEN INSPECTION
            </div>
            <div className="mt-2 space-y-1 pt-1 font-mono text-[10px] tabular-nums">
              <div className="flex justify-between">
                <span className="text-secondary">LOCATION</span>
                <span className="text-on-surface uppercase">Circular Rd, Daska</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">SHOWROOM SLOTS</span>
                <span className="text-primary-container font-semibold">18 VEHICLES</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">STOCK AUDIT</span>
                <span className="text-on-surface">100% INSPECTED</span>
              </div>
            </div>
          </div>
        </div>

        <DoubleRule variant="dark" className="mt-6" />
      </section>

      {/* Filter & Controls Toolbar */}
      <section className="max-w-7xl mx-auto px-6 pb-6 w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface-container p-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `ALL (${counts.all})` },
                { id: 'lot', label: `SHOWROOM LOT (${counts.lot})` },
                { id: 'sedans', label: `SEDANS & HATCHBACKS (${counts.sedans})` },
                { id: 'suvs', label: `SUVS (${counts.suvs})` },
              ] as Array<{ id: 'all' | GalleryCategory; label: string }>
            ).map((btn) => {
              const isActive = activeCategory === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveCategory(btn.id)}
                  className={`px-4 py-2 font-mono text-[12px] sm:text-[13px] font-medium uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <span className="font-mono text-[10px] uppercase text-secondary tracking-wider hidden md:inline">
              CLICK IMAGE TO EXPAND LEDGER
            </span>
            <button
              type="button"
              onClick={() => setMetricsVisible((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-lowest border border-surface-dim text-on-surface font-mono text-[10px] uppercase hover:bg-surface-dim transition-colors cursor-pointer whitespace-nowrap"
            >
              {metricsVisible ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{metricsVisible ? 'HIDE METRICS' : 'SHOW METRICS'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Asymmetric Photo Ledger Mosaic */}
      <section className="max-w-7xl mx-auto px-6 pb-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {filteredItems.map((item) => {
            if (item.isFeature) {
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectGalleryItem(item)}
                  className={`${item.colSpanClass} group relative bg-inverse-surface cursor-pointer overflow-hidden shadow-md flex flex-col justify-between`}
                >
                  <div className={`relative w-full ${item.imageHeightClass} overflow-hidden bg-surface-dim`}>
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      darkSurface
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      <span className="bg-primary-container text-on-primary-container px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">
                        {item.tag}
                      </span>
                      {item.locationBadge && (
                        <span className="bg-on-surface/85 text-inverse-on-surface px-2.5 py-1 font-mono text-[10px] uppercase">
                          {item.locationBadge}
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center justify-center bg-on-surface/70 text-inverse-on-surface p-1.5 rounded-full">
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-inverse-on-surface">
                      <div className="font-mono text-[10px] text-primary-fixed uppercase tracking-widest">
                        {item.categoryEyebrow}
                      </div>
                      <h3 className="font-display font-extrabold text-[24px] sm:text-[28px] leading-[1.05] uppercase tracking-tight text-inverse-on-surface">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-[13px] font-medium text-secondary-fixed-dim line-clamp-1 mt-1">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="bg-surface-container-high px-4 py-2 flex items-center justify-between text-on-surface font-mono text-[10px] uppercase">
                    <span>{item.footerLeft}</span>
                    <span className="text-primary-container font-semibold">{item.footerRight}</span>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                onClick={() => onSelectGalleryItem(item)}
                className={`${item.colSpanClass} group relative bg-surface-container-lowest border border-surface-dim cursor-pointer overflow-hidden shadow-sm flex flex-col justify-between hover:border-on-surface transition-colors`}
              >
                <div className={`relative w-full ${item.imageHeightClass} overflow-hidden bg-surface-dim`}>
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-inverse-surface text-inverse-on-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </div>
                  {item.priceBadge && (
                    <div className="absolute bottom-2 right-2">
                      <span className="bg-primary-container text-on-primary-container px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums">
                        {item.priceBadge}
                      </span>
                    </div>
                  )}
                  {item.bottomBadge && (
                    <div className="absolute bottom-2 left-2">
                      <span className="bg-on-surface/85 text-inverse-on-surface px-2.5 py-0.5 font-mono text-[10px] uppercase">
                        {item.bottomBadge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-secondary">
                      {item.categoryEyebrow}
                    </div>
                    <h3 className="font-display font-extrabold text-[20px] leading-[1.1] uppercase text-on-surface mt-1">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="text-[13px] text-secondary mt-1.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  {metricsVisible && item.specs.length > 0 && (
                    <div className="mt-4 pt-2 border-t border-surface-dim space-y-1 font-mono text-[10px]">
                      {item.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-2">
                          <span className="text-secondary">{spec.label}</span>
                          <span
                            className={`uppercase tabular-nums ${
                              spec.highlight
                                ? 'text-primary-container font-semibold'
                                : 'text-on-surface'
                            }`}
                          >
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Showroom Walkthrough Video Feature Section */}
      <section className="w-full bg-inverse-surface text-inverse-on-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-primary-fixed">
                VIDEO RECORD · 30-SEC SEQUENCE
              </div>
              <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] uppercase text-inverse-on-surface mt-1">
                SHOWROOM FLOOR WALKTHROUGH
              </h2>
            </div>
            <div className="font-mono text-[10px] uppercase text-secondary-fixed-dim max-w-sm">
              Uncut camera roll of current active inventory at Jinah Chowk premises.
            </div>
          </div>

          {/* Interactive Walkthrough Player */}
          <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] bg-on-surface overflow-hidden shadow-xl group">
            <SmartImage
              src={activeFrame.src}
              alt={activeFrame.caption}
              fallbackTitle="Showroom Floor Walkthrough"
              className="w-full h-full object-cover"
              darkSurface
            />
            <div className="absolute inset-0 bg-on-surface/50 flex flex-col justify-between p-4 sm:p-6 transition-colors">
              {/* Top Strip */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <span className="text-inverse-on-surface font-semibold">
                    {isPlayingTour ? 'PLAYING · 4K 60FPS' : 'REC · 4K 60FPS'}
                  </span>
                  <span className="hidden sm:inline-block text-secondary-fixed-dim">
                    | AUDIO MUTED BY DEFAULT
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-inverse-on-surface bg-inverse-surface/90 px-2.5 py-1">
                  <Video className="w-4 h-4" aria-hidden="true" />
                  <span>{activeFrame.cam}</span>
                </div>
              </div>

              {/* Center Play / Pause Controls */}
              <div className="self-center flex flex-col items-center gap-3 text-center">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={isPlayingTour ? 'Pause Showroom Tour' : 'Play Showroom Tour'}
                    onClick={() => setIsPlayingTour((prev) => !prev)}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  >
                    {isPlayingTour ? (
                      <Pause className="w-9 h-9" />
                    ) : (
                      <Play className="w-10 h-10 ml-1" />
                    )}
                  </button>
                  {isPlayingTour && (
                    <button
                      type="button"
                      aria-label="Restart Showroom Tour"
                      onClick={() => setTourSeconds(0)}
                      className="w-10 h-10 rounded-full bg-inverse-surface/90 text-inverse-on-surface hover:text-primary-fixed flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="font-mono text-[12px] sm:text-[13px] uppercase tracking-wider text-inverse-on-surface bg-inverse-surface/90 px-4 py-1.5">
                  {isPlayingTour ? activeFrame.caption : 'START 30-SEC IMMERSIVE TOUR'}
                </div>
              </div>

              {/* Progress Bar & Timecode */}
              <div className="space-y-1.5">
                <div className="w-full bg-secondary/50 h-1.5 overflow-hidden">
                  <div
                    className="bg-primary-container h-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 pt-1 font-mono text-[10px] text-secondary-fixed-dim">
                  <span className="text-inverse-on-surface font-medium uppercase">
                    SHOWROOM WALKTHROUGH · DASKA CIRCULAR ROAD [AUDIO MUTED BY DEFAULT]
                  </span>
                  <div className="flex items-center gap-4 tabular-nums">
                    <span>TIMECODE: 00:{paddedSeconds} / 00:30</span>
                    <span className="text-primary-fixed uppercase font-semibold">VERIFIED HD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inspection Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-surface-container-high/10 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-primary-fixed uppercase">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>TRANSPARENCY STANDARD</span>
              </div>
              <p className="text-[13px] text-inverse-on-surface mt-1">
                No studio trickery. Every photo and recording captures the vehicle under authentic
                showroom daylight.
              </p>
            </div>
            <div className="bg-surface-container-high/10 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-primary-fixed uppercase">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>CLEAR TITLE ONLY</span>
              </div>
              <p className="text-[13px] text-inverse-on-surface mt-1">
                Guaranteed original excise tax tokens, genuine computerized books, and CPLC/Police
                cleared files.
              </p>
            </div>
            <div className="bg-surface-container-high/10 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-primary-fixed uppercase">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>IN-PERSON TEST DRIVES</span>
              </div>
              <p className="text-[13px] text-inverse-on-surface mt-1">
                All 18 units parked on the forecourt are fueled and prepared for immediate customer
                road trials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom Visit & Physical Map Ledger Strip */}
      <section className="max-w-7xl mx-auto px-6 py-10 w-full">
        <div className="bg-surface-container-lowest border border-surface-dim p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="inline-block bg-primary-container text-on-primary-container px-2.5 py-0.5 font-mono text-[10px] uppercase">
                PHYSICAL VERIFICATION
              </div>
              <h2 className="font-display font-extrabold text-[32px] sm:text-[42px] leading-[0.98] uppercase text-on-surface">
                SEE ANY VEHICLE IN PERSON AT JINAH CHOWK
              </h2>
              <p className="text-[15px] text-secondary leading-relaxed">
                Photographs are rigorous, but an in-person door slam, engine rumble, and chassis
                inspection builds absolute certainty. We welcome third-party mechanics at our
                premises anytime.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary-container" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-on-surface uppercase">
                    HOIST AVAILABLE ON SITE
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary-container" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-on-surface uppercase">
                    DIGITAL PAINT TESTER ON-SITE
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary-container" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-on-surface uppercase">
                    INSTANT TOKEN PAYMENT RECORD
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-container p-4 flex flex-col justify-between h-full">
              <div>
                <div className="font-mono text-[10px] uppercase text-secondary">SHOWROOM ADDRESS</div>
                <div className="font-display font-extrabold text-[20px] uppercase text-on-surface mt-1">
                  CIRCULAR ROAD, DASKA
                </div>
                <p className="text-[13px] text-secondary mt-1">
                  Opposite National Bank, Jinah Chowk, Distt. Sialkot, Punjab.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-dim space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-secondary">CONTACT LOT INCHARGE:</span>
                  <span className="text-on-surface font-semibold tabular-nums">
                    {SHOWROOM_INFO.primaryPhone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="w-full bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary py-2.5 px-4 flex items-center justify-center gap-1.5 font-mono text-[13px] uppercase transition-colors cursor-pointer"
                >
                  <Navigation className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>GET DIRECTIONS TO FORECOURT</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
