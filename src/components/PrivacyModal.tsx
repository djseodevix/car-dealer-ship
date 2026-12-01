import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/showroomData';
import { DoubleRule } from './DoubleRule';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex bg-on-surface/80 backdrop-blur-sm items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-container-lowest border border-on-surface shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-on-surface text-inverse-on-surface px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary-fixed" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider">
              SHOWROOM PRIVACY &amp; BUYER TERMS
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-inverse-on-surface hover:text-primary-fixed flex items-center gap-1 font-mono text-[11px] uppercase cursor-pointer"
          >
            <span>CLOSE</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <span className="font-mono text-[10px] uppercase text-secondary">
              OFFICIAL DEALERSHIP NOTICE · DASKA
            </span>
            <h3
              id="privacy-modal-title"
              className="font-display font-extrabold text-[24px] uppercase text-on-surface mt-1"
            >
              CLIENT PRIVACY &amp; DOCUMENT HANDLING
            </h3>
          </div>

          <DoubleRule variant="compact" />

          <div className="space-y-3 text-[14px] leading-relaxed text-on-surface">
            <p>
              <strong>1. Inquiry Confidentiality:</strong> Contact details submitted via our
              showroom inquiry form (name, phone number, vehicle preference) are used solely by
              principals Ali Hassan and Muhammad Safdar to respond to your vehicle request. We do
              not sell or share client phone numbers with external brokers.
            </p>
            <p>
              <strong>2. Biometric &amp; Excise Records:</strong> CNIC copies, excise smart cards,
              and registration files handled during vehicle transfers are processed strictly for
              official Punjab and Islamabad Excise verification and NADRA biometric clearance.
            </p>
            <p>
              <strong>3. Physical Verification Policy:</strong> All listed vehicle details are
              confirmed in person at {SHOWROOM_INFO.addressFull}. Buyers are welcome to bring
              independent mechanics or inspect original records prior to any token payment.
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="bg-on-surface text-inverse-on-surface hover:bg-primary-container px-5 py-2.5 font-mono text-[12px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              CLOSE NOTICE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
