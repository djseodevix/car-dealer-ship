import React, { useEffect } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { CarListing } from '../types';
import { SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from './DoubleRule';
import { SmartImage } from './SmartImage';

interface CarDetailModalProps {
  car: CarListing | null;
  onClose: () => void;
}

export const CarDetailModal: React.FC<CarDetailModalProps> = ({ car, onClose }) => {
  useEffect(() => {
    if (!car) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [car, onClose]);

  if (!car) return null;

  const whatsappUrl = `https://wa.me/923000401681?text=${encodeURIComponent(
    `Assalam o Alaikum, I am inquiring about the ${car.title} (Condition: ${car.status}, Mileage: ${car.mileage}) listed at Kmaal Moters showroom.`
  )}`;

  const specRows = [
    { label: 'APPROX YEAR', value: car.year },
    { label: 'CONDITION STATUS', value: car.inspectionNote || car.status },
    { label: 'DISPLACEMENT / ENGINE', value: car.engineFull },
    { label: 'TRANSMISSION TYPE', value: car.transmissionFull },
    ...(car.drive ? [{ label: 'DRIVE', value: car.drive }] : []),
    { label: 'REGISTRATION', value: car.registration },
    { label: 'EXTERIOR COLOR', value: car.color },
    { label: 'MILEAGE / AUDIT', value: car.mileage !== 'CALL FOR DETAILS' ? car.mileage : car.odometerAudit },
    ...(car.features ? [{ label: 'COMMON FEATURES', value: car.features }] : []),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex bg-on-surface/80 backdrop-blur-sm items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-surface-container-lowest border border-on-surface shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-on-surface text-inverse-on-surface border-b border-surface-dim sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-primary-container inline-block" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
              OFFICIAL SPECIFICATION SHEET · KMAAL MOTERS DASKA
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-inverse-on-surface hover:text-primary-fixed transition-colors flex items-center gap-1 font-mono text-[11px] uppercase cursor-pointer"
          >
            <span>CLOSE [ESC]</span>
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Visual & Fast Action */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative aspect-[16/10] w-full bg-surface-dim overflow-hidden border border-surface-dim">
              <SmartImage
                src={car.image}
                alt={car.title}
                fallbackTitle={car.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-on-surface text-inverse-on-surface font-mono text-[10px] uppercase px-2 py-0.5">
                {car.status}
              </div>
            </div>

            <div className="bg-surface-container-low p-4 border border-surface-dim">
              <div className="font-mono text-[10px] uppercase text-secondary mb-1">
                INVENTORY LOCATION
              </div>
              <div className="text-[15px] text-on-surface font-semibold mb-3">
                Kmaal Moters, {SHOWROOM_INFO.addressFull}
              </div>
              <div className="flex flex-col gap-1.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#1f8a4c] hover:bg-[#19723e] text-white py-2.5 px-4 font-mono text-[11px] uppercase text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-[17px] h-[17px]" aria-hidden="true" />
                  WHATSAPP ABOUT THIS CAR
                </a>
                <a
                  href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                  className="w-full bg-primary-container hover:bg-primary text-on-primary-container py-2.5 px-4 font-mono text-[11px] uppercase text-center flex items-center justify-center gap-2 transition-colors tabular-nums"
                >
                  <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
                  CALL SHOWROOM: {SHOWROOM_INFO.primaryPhone}
                </a>
              </div>
              <div className="font-mono text-[10px] text-secondary text-center uppercase mt-2">
                VERIFIABLE CHASSIS NUMBER UPON SHOWROOM VISIT
              </div>
            </div>
          </div>

          {/* Right Column: Spec Ledger */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[10px] text-secondary uppercase">
                AUTHENTICATED LEDGER ENTRY
              </div>
              <h3
                id="car-modal-title"
                className="font-display font-extrabold text-[28px] leading-[1.05] uppercase italic text-on-surface mt-1"
              >
                {car.title}
              </h3>

              <DoubleRule variant="compact" className="my-4" />

              <div className="font-mono text-[11px]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-4 py-2 border-b border-surface-dim"
                  >
                    <span className="text-secondary uppercase shrink-0">{row.label}</span>
                    <span className="text-on-surface font-semibold uppercase text-right tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-surface-dim flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] text-secondary uppercase block">
                  PRICE GUIDELINE
                </span>
                <span className="font-display font-extrabold text-[20px] text-primary-container uppercase">
                  CALL FOR CURRENT PRICE
                </span>
              </div>
              <span className="font-mono text-[10px] text-secondary uppercase">
                TRUTH IS OUR WORTH
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
