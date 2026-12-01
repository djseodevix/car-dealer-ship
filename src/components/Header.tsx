import React, { useState } from 'react';
import { Menu, Phone, User, X } from 'lucide-react';
import { PageId } from '../types';
import { PARTNERS, SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'HOME' },
  { id: 'our-cars', label: 'CARS' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'services', label: 'SERVICES' },
  { id: 'about-us', label: 'ABOUT' },
  { id: 'contact-us', label: 'CONTACT' },
];

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deskPopoverOpen, setDeskPopoverOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    setDeskPopoverOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-on-surface text-inverse-on-surface border-b border-secondary/40">
      <div className="h-[76px] max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary-container"
        >
          <div className="h-8 w-8 shrink-0 overflow-hidden flex items-center justify-center">
            <SmartImage
              src={SHOWROOM_IMAGES.logo}
              alt="Kmaal Moters Logo"
              className="h-8 w-auto object-contain"
              fallbackTitle="KM"
              darkSurface
            />
          </div>
          <span className="font-display font-extrabold text-[20px] leading-none uppercase tracking-tight text-inverse-on-surface whitespace-nowrap shrink-0">
            Kmaal Moters
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`font-mono text-[13px] font-medium uppercase tracking-[0.06em] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-container ${
                  isActive
                    ? 'border-b-2 border-primary-container text-inverse-on-surface'
                    : 'text-secondary-fixed-dim hover:text-inverse-on-surface hover:border-b-2 hover:border-primary-container'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0 relative">
          <a
            href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
            className="hidden sm:inline-block font-mono text-[13px] font-medium tracking-[0.06em] text-inverse-on-surface hover:text-primary-fixed transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            {SHOWROOM_INFO.primaryPhone}
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('contact-us')}
            className="hidden sm:inline-flex bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary px-4 py-2 rounded font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            VISIT SHOWROOM
          </button>

          {/* Direct Owners Popover Toggle */}
          <button
            type="button"
            aria-label="Showroom Leadership Direct Contacts"
            aria-expanded={deskPopoverOpen}
            onClick={() => setDeskPopoverOpen((prev) => !prev)}
            className="w-9 h-9 rounded-full bg-primary hover:bg-primary-container flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="Speak with Showroom Owners"
          >
            <User className="w-[18px] h-[18px] text-on-primary" aria-hidden="true" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center border border-secondary/50 text-inverse-on-surface hover:border-inverse-on-surface transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Owners Quick-Contact Popover */}
          {deskPopoverOpen && (
            <div className="absolute right-0 top-[54px] w-72 bg-surface-container-lowest text-on-surface border border-on-surface shadow-xl z-50">
              <div className="bg-on-surface text-inverse-on-surface px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  DIRECT OWNER DESK
                </span>
                <button
                  type="button"
                  onClick={() => setDeskPopoverOpen(false)}
                  aria-label="Close contact popover"
                  className="text-secondary-fixed-dim hover:text-inverse-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="divide-y divide-surface-dim">
                {PARTNERS.map((partner) => (
                  <div key={partner.id} className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-secondary">
                        {partner.role}
                      </div>
                      <div className="font-display font-extrabold text-[15px] uppercase text-on-surface">
                        {partner.name}
                      </div>
                      <div className="font-mono text-[12px] text-primary-container tabular-nums">
                        {partner.phone}
                      </div>
                    </div>
                    <a
                      href={partner.telHref}
                      className="w-9 h-9 bg-primary-container hover:bg-primary text-on-primary-container flex items-center justify-center transition-colors shrink-0"
                      aria-label={`Call ${partner.name}`}
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-surface-container-low border-t border-surface-dim">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact-us')}
                  className="w-full py-2 bg-on-surface text-inverse-on-surface hover:bg-primary-container font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  OPEN FULL CONTACT PAGE →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-on-surface border-t border-secondary/40 px-6 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-3 px-3 text-left font-mono text-[13px] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                    isActive
                      ? 'border-primary-container bg-inverse-surface text-inverse-on-surface'
                      : 'border-secondary/30 text-secondary-fixed-dim hover:text-inverse-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <a
              href={`tel:${SHOWROOM_INFO.primaryPhone.replace(/-/g, '')}`}
              className="flex-1 py-2.5 px-4 border border-secondary/50 text-center font-mono text-[12px] uppercase text-inverse-on-surface tabular-nums"
            >
              CALL {SHOWROOM_INFO.primaryPhone}
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('contact-us')}
              className="flex-1 py-2.5 px-4 bg-primary-container text-on-primary-container font-mono text-[12px] uppercase tracking-wider cursor-pointer"
            >
              VISIT SHOWROOM
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
