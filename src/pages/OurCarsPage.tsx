import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Gauge,
  Handshake,
  PhoneCall,
  Search,
  SearchX,
  ShieldCheck,
} from 'lucide-react';
import { CarListing } from '../types';
import { CAR_INVENTORY, SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from '../components/DoubleRule';
import { SmartImage } from '../components/SmartImage';

interface OurCarsPageProps {
  onSelectCar: (car: CarListing) => void;
}

type StatusFilter = 'all' | 'NEW' | 'USED';
type MakeFilter = 'all' | 'toyota' | 'honda' | 'suzuki' | 'kia';

export const OurCarsPage: React.FC<OurCarsPageProps> = ({ onSelectCar }) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [makeFilter, setMakeFilter] = useState<MakeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAR_INVENTORY.filter((car) => {
      const matchesStatus = statusFilter === 'all' || car.status === statusFilter;
      const matchesMake = makeFilter === 'all' || car.make === makeFilter;
      const matchesQuery =
        !q ||
        car.title.toLowerCase().includes(q) ||
        car.makeLabel.toLowerCase().includes(q) ||
        car.registration.toLowerCase().includes(q) ||
        car.modelGrade.toLowerCase().includes(q);
      return matchesStatus && matchesMake && matchesQuery;
    });
  }, [statusFilter, makeFilter, searchQuery]);

  const resetFilters = () => {
    setStatusFilter('all');
    setMakeFilter('all');
    setSearchQuery('');
  };

  const paddedCount =
    filteredCars.length < 10 ? `0${filteredCars.length}` : `${filteredCars.length}`;

  return (
    <div className="flex flex-col w-full">
      {/* Top Editorial Header & Ledger Title Banner */}
      <section className="w-full bg-surface-container-low border-b border-surface-dim">
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Ledger Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-primary-container inline-block" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-on-surface">
                INVENTORY LEDGER · DASKA YARD
              </span>
            </div>
            <div className="font-mono text-[10px] font-medium uppercase text-secondary">
              REGISTRY VERIFIED: <span className="text-on-surface font-semibold">ACTIVE LOT</span>
            </div>
          </div>

          {/* Main Display Title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display font-black text-[48px] sm:text-[64px] leading-[0.92] uppercase tracking-tighter text-on-surface italic">
                OUR CARS
              </h1>
              <p className="text-[15px] text-secondary mt-2 max-w-xl leading-relaxed">
                Showroom listings. Call for current availability and price. Genuine vehicle files,
                verifiable mileage, and physical yard inspection at Circular Road, Daska.
              </p>
            </div>

            {/* Quick Dial Status Box */}
            <div className="bg-surface-container-lowest p-4 border border-surface-dim flex items-center gap-4 shrink-0">
              <div className="w-10 h-10 bg-primary-container text-on-primary-container flex items-center justify-center">
                <PhoneCall className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-secondary uppercase">
                  DIRECT DESK INQUIRY
                </div>
                <a
                  href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                  className="font-display font-extrabold text-[20px] text-on-surface hover:text-primary transition-colors tabular-nums"
                >
                  {SHOWROOM_INFO.primaryPhone}
                </a>
              </div>
            </div>
          </div>

          <DoubleRule variant="light" className="mt-6" />
        </div>
      </section>

      {/* Sticky Utilitarian Filter Bar */}
      <section className="sticky top-[76px] z-40 w-full bg-surface-container-lowest/95 backdrop-blur border-b border-surface-dim shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
            {(['all', 'NEW', 'USED'] as StatusFilter[]).map((status) => {
              const isActive = statusFilter === status;
              const label = status === 'all' ? 'ALL' : status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-1.5 font-mono text-[11px] font-medium uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-on-surface text-inverse-on-surface border-on-surface'
                      : 'bg-surface-container text-on-surface border-surface-dim hover:bg-surface-dim'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Search & Make Filter */}
          <div className="flex flex-1 max-w-2xl items-center gap-2">
            <div className="relative min-w-[140px]">
              <label htmlFor="make-select" className="sr-only">
                Filter by Vehicle Make
              </label>
              <select
                id="make-select"
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value as MakeFilter)}
                className="w-full bg-surface-container-low border border-surface-dim font-mono text-[11px] uppercase py-2 pl-2.5 pr-7 text-on-surface rounded-none appearance-none focus:border-on-surface focus:outline-none cursor-pointer"
              >
                <option value="all">ALL MAKES</option>
                <option value="toyota">TOYOTA</option>
                <option value="honda">HONDA</option>
                <option value="suzuki">SUZUKI</option>
                <option value="kia">KIA</option>
              </select>
              <ChevronDown
                className="w-4 h-4 absolute right-2 top-2.5 pointer-events-none text-secondary"
                aria-hidden="true"
              />
            </div>

            <div className="relative flex-1">
              <label htmlFor="search-listings-input" className="sr-only">
                Search vehicle listings
              </label>
              <input
                id="search-listings-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH LISTINGS (ALTIS, CIVIC, ALTO...)"
                className="w-full bg-surface-container-low border border-surface-dim font-mono text-[11px] py-2 pl-9 pr-3 text-on-surface placeholder:text-secondary rounded-none focus:border-on-surface focus:outline-none uppercase"
              />
              <Search
                className="w-4 h-4 absolute left-2.5 top-2.5 text-secondary"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Live Count Display */}
          <div className="hidden lg:flex items-center gap-2 border-l border-surface-dim pl-4">
            <span className="font-mono text-[11px] uppercase text-on-surface font-semibold tracking-wider tabular-nums whitespace-nowrap">
              {paddedCount} LISTINGS AVAILABLE
            </span>
          </div>
        </div>
      </section>

      {/* Inventory Grid Section */}
      <section className="w-full py-10 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          {filteredCars.length === 0 ? (
            <div className="w-full bg-surface-container-low border border-surface-dim p-10 text-center my-6">
              <SearchX
                className="w-12 h-12 text-primary-container mx-auto mb-2"
                aria-hidden="true"
              />
              <h2 className="font-display font-extrabold text-[28px] uppercase italic text-on-surface mb-1">
                NO LISTINGS MATCH YOUR CRITERIA
              </h2>
              <p className="text-[15px] text-secondary max-w-lg mx-auto mb-4">
                No listings match. Call us directly at {SHOWROOM_INFO.primaryPhone}, we may have it
                arriving soon or available in our private showroom registry.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 bg-on-surface text-inverse-on-surface hover:bg-inverse-surface font-mono text-[11px] uppercase transition-colors cursor-pointer"
                >
                  RESET FILTERS
                </button>
                <a
                  href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                  className="px-4 py-2 bg-primary-container text-on-primary-container font-mono text-[11px] uppercase hover:bg-primary transition-colors"
                >
                  CALL SHOWROOM
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCars.map((car) => (
                <article
                  key={car.id}
                  className="flex flex-col bg-surface-container-lowest border border-surface-dim group hover:border-on-surface transition-colors"
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between px-4 py-2 border-b border-surface-dim bg-surface-container-low">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-on-surface font-semibold tabular-nums">
                      LISTING #{car.listingNumber}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase">
                      <span className="text-secondary">{car.fileBadge}</span>
                      <span className="text-secondary" aria-hidden="true">
                        ·
                      </span>
                      <span
                        className={
                          car.status === 'NEW'
                            ? 'text-primary-container font-bold'
                            : 'text-on-surface font-bold'
                        }
                      >
                        {car.status}
                      </span>
                    </div>
                  </div>

                  {/* Image Stage */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dim">
                    <SmartImage
                      src={car.image}
                      alt={car.title}
                      fallbackTitle={car.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute bottom-2 left-2 bg-on-surface/90 text-inverse-on-surface font-mono text-[10px] uppercase px-2 py-0.5">
                      {car.inspectionNote}
                    </div>
                  </div>

                  {/* Title & Spec Matrix */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-secondary tracking-widest">
                        {car.makeLabel}
                      </div>
                      <h2 className="font-display font-extrabold text-[20px] leading-[1.1] uppercase text-on-surface italic mt-1">
                        {car.title}
                      </h2>

                      <div className="mt-4 border-t border-surface-dim font-mono text-[10px]">
                        <div className="flex justify-between py-1.5 border-b border-surface-dim gap-2">
                          <span className="text-secondary uppercase">YEAR / MODEL</span>
                          <span className="text-on-surface uppercase font-medium text-right tabular-nums">
                            {car.modelGrade}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-surface-dim gap-2">
                          <span className="text-secondary uppercase">ENGINE / TRANSMISSION</span>
                          <span className="text-on-surface uppercase font-medium text-right">
                            {car.engineShort}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-surface-dim gap-2">
                          <span className="text-secondary uppercase">FUEL / ODOMETER</span>
                          <span className="text-on-surface uppercase font-medium text-right tabular-nums">
                            {car.fuel} · {car.mileage}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-surface-dim gap-2">
                          <span className="text-secondary uppercase">REGISTRATION</span>
                          <span className="text-on-surface uppercase font-medium text-right">
                            {car.registration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Call to Action */}
                    <div className="pt-4 mt-2 border-t border-surface-dim flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-secondary block">
                          ASKING VALUATION
                        </span>
                        <span className="font-display font-extrabold text-[18px] text-primary-container uppercase tracking-tight">
                          CALL FOR PRICE
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCar(car)}
                        className="px-4 py-2.5 bg-on-surface hover:bg-primary-container text-inverse-on-surface font-mono text-[11px] uppercase transition-colors shrink-0 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>VIEW DETAILS</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Physical Showroom Transparency Banner */}
      <section className="w-full bg-surface-container border-t border-surface-dim py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-surface-container-lowest border border-surface-dim">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-primary-container" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase font-bold text-on-surface">
                  DOCUMENT INTEGRITY
                </span>
              </div>
              <p className="text-[13px] font-medium text-secondary leading-relaxed">
                No duplicate excise books or tampered files. Every vehicle carries complete tax
                challans, computerized registration, and original return file on desk.
              </p>
            </div>

            <div className="p-4 bg-surface-container-lowest border border-surface-dim">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="w-5 h-5 text-primary-container" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase font-bold text-on-surface">
                  ODOMETER CERTIFICATION
                </span>
              </div>
              <p className="text-[13px] font-medium text-secondary leading-relaxed">
                Strict refusal of rolled-back clusters. We cross-verify dealership inspection
                sheets and service invoices before admitting inventory to our Daska yard.
              </p>
            </div>

            <div className="p-4 bg-surface-container-lowest border border-surface-dim">
              <div className="flex items-center gap-2 mb-2">
                <Handshake className="w-5 h-5 text-primary-container" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase font-bold text-on-surface">
                  ON-SITE DEALERSHIP
                </span>
              </div>
              <p className="text-[13px] font-medium text-secondary leading-relaxed">
                Visit {SHOWROOM_INFO.addressShort} for ramp inspections with your trusted denter or
                mechanic prior to token payment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
