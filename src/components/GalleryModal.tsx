import React, { useEffect } from 'react';
import { Phone, ShieldCheck, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from './DoubleRule';
import { SmartImage } from './SmartImage';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex bg-on-surface/90 backdrop-blur-sm items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative flex flex-col border border-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Ledger Bar */}
        <div className="bg-inverse-surface text-inverse-on-surface px-4 py-2.5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-primary-container inline-block" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary-fixed">
              {item.tag}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close vehicle details"
            onClick={onClose}
            className="text-inverse-on-surface hover:text-primary-fixed p-1 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left: Image Viewer */}
          <div className="lg:col-span-7 bg-on-surface relative flex items-center justify-center min-h-[300px] lg:min-h-[440px]">
            <SmartImage
              src={item.image}
              alt={item.alt}
              fallbackTitle={item.title}
              className="w-full h-full max-h-[500px] object-contain bg-on-surface"
              darkSurface
            />
            <div className="absolute bottom-2 left-2 bg-on-surface/85 text-inverse-on-surface px-2.5 py-1 font-mono text-[10px] uppercase">
              OFFICIAL KMAAL MOTERS RECORD
            </div>
          </div>

          {/* Right: Ledger Data Sheet */}
          <div className="lg:col-span-5 p-4 sm:p-6 flex flex-col justify-between bg-surface-container-low">
            <div>
              <div className="font-mono text-[10px] uppercase text-secondary">
                REGISTRATION FILE AUDIT
              </div>
              <h3
                id="gallery-modal-title"
                className="font-display font-extrabold text-[26px] uppercase text-on-surface mt-1 leading-tight"
              >
                {item.title}
              </h3>

              <DoubleRule variant="compact" className="my-3" />

              <div className="space-y-1 mt-4 font-mono text-[11px]">
                <div className="flex justify-between py-1 border-b border-surface-dim gap-2">
                  <span className="text-secondary uppercase">DATE ON LOT</span>
                  <span className="text-on-surface font-semibold uppercase tabular-nums">
                    {item.date}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-dim gap-2">
                  <span className="text-secondary uppercase">PHYSICAL LOCATION</span>
                  <span className="text-on-surface uppercase text-right">{item.lot}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-dim gap-2">
                  <span className="text-secondary uppercase">CONDITION RATING</span>
                  <span className="text-primary-container font-semibold uppercase text-right">
                    {item.condition}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-dim gap-2">
                  <span className="text-secondary uppercase">CHASSIS / AUDIT ID</span>
                  <span className="text-on-surface uppercase tabular-nums text-right">
                    {item.vin}
                  </span>
                </div>
                <div className="flex justify-between py-1 gap-2">
                  <span className="text-secondary uppercase">INSPECTOR</span>
                  <span className="text-on-surface uppercase text-right">
                    ALI HASSAN (SHOWROOM LEAD)
                  </span>
                </div>
              </div>

              {/* Guarantee Callout */}
              <div className="bg-surface-container p-3 mt-4 border border-surface-dim">
                <div className="font-mono text-[11px] text-primary-container uppercase font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>ORIGINAL PAPERS GUARANTEED</span>
                </div>
                <p className="text-[13px] text-secondary mt-1 leading-relaxed">
                  Verified against Punjab Excise Database. Complete chain of ownership verified and
                  archived at our Jinah Chowk office.
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 space-y-2 pt-3 border-t border-surface-dim">
              <a
                href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
                className="w-full bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary py-2.5 px-4 flex items-center justify-center gap-2 font-mono text-[13px] uppercase tracking-wider transition-colors"
              >
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>INQUIRE ABOUT THIS LOT RECORD</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-surface-container-high hover:bg-surface-dim text-on-surface py-2.5 font-mono text-[11px] uppercase transition-colors cursor-pointer"
              >
                RETURN TO GALLERY
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
