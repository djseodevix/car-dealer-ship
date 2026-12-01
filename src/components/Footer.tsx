import React from 'react';
import { MapPin } from 'lucide-react';
import { PageId } from '../types';
import { SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from './DoubleRule';
import { ShowroomSeal } from './ShowroomSeal';
import { SmartImage } from './SmartImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenPrivacy: () => void;
}

const FOOTER_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'HOME' },
  { id: 'our-cars', label: 'CARS' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'services', label: 'SERVICES' },
  { id: 'about-us', label: 'ABOUT' },
  { id: 'contact-us', label: 'CONTACT' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPrivacy }) => {
  return (
    <footer className="w-full bg-on-surface text-inverse-on-surface">
      <DoubleRule variant="dark" />
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Brand & Address */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 shrink-0 overflow-hidden flex items-center justify-center">
              <SmartImage
                src={SHOWROOM_IMAGES.logo}
                alt="Kmaal Moters Logo"
                className="h-8 w-auto object-contain"
                fallbackTitle="KM"
                darkSurface
              />
            </div>
            <span className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface">
              Kmaal Moters
            </span>
          </div>
          <p className="text-[13px] font-medium text-secondary-fixed-dim">
            {SHOWROOM_INFO.tagline}
          </p>
          <p className="text-[13px] font-medium text-inverse-on-surface">
            {SHOWROOM_INFO.addressFull}
          </p>
          <p className="font-mono text-[13px] font-medium tracking-[0.06em] text-inverse-on-surface tabular-nums">
            {SHOWROOM_INFO.primaryPhone} / {SHOWROOM_INFO.secondaryPhone}
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary-fixed-dim">
            NAVIGATION
          </span>
          <div className="grid grid-cols-2 gap-2">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="text-left font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-inverse-on-surface hover:text-primary-fixed transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-left font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-secondary-fixed-dim hover:text-inverse-on-surface transition-colors cursor-pointer"
            >
              PRIVACY
            </button>
          </div>
        </div>

        {/* Column 3: Seal & Maps */}
        <div className="flex flex-col items-start md:items-end justify-between gap-4">
          <ShowroomSeal variant="outline" className="border-secondary" />
          <a
            href={SHOWROOM_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-primary-fixed hover:text-inverse-on-surface transition-colors"
          >
            <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
            OPEN IN MAPS
          </a>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-secondary/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-secondary-fixed-dim">
            © 2025 Kmaal Moters. All rights reserved.
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-secondary-fixed-dim">
            DASKA · SIALKOT
          </span>
        </div>
      </div>
    </footer>
  );
};
