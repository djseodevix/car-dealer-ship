import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Handshake,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  Share2,
  Shield,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { PARTNERS, SHOWROOM_IMAGES, SHOWROOM_INFO } from '../data/showroomData';
import { SmartImage } from '../components/SmartImage';

interface ContactUsPageProps {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  { value: 'buy', label: 'Buying a Car (Showroom Stock)' },
  { value: 'sell', label: 'Selling a Car (Direct Cash Purchase)' },
  { value: 'exchange', label: 'Car Exchange / Trade-In Valuation' },
  { value: 'inspection', label: 'Physical Pre-Purchase Inspection' },
  { value: 'transfer', label: 'Document Transfer / Excise Support' },
];

export const ContactUsPage: React.FC<ContactUsPageProps> = ({ preselectedService }) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceCategory, setServiceCategory] = useState(preselectedService || 'buy');
  const [vehicleBudget, setVehicleBudget] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    phone: string;
    serviceLabel: string;
    vehicle: string;
    timestamp: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceCategory(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot) return;

    const cleanName = fullName.trim();
    const cleanPhone = phoneNumber.trim();
    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 11-digit mobile or WhatsApp number (e.g. 0300-0401681).');
      return;
    }

    const serviceObj = SERVICE_OPTIONS.find((s) => s.value === serviceCategory);
    const serviceLabel = serviceObj?.label || 'Vehicle Inquiry';
    const vehicle = vehicleBudget.trim() || 'General Showroom Inquiry';
    const notes = clientMessage.trim();

    const waText = [
      `Assalam o Alaikum Kmaal Moters,`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Service: ${serviceLabel}`,
      `Vehicle/Budget: ${vehicle}`,
      notes ? `Details: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/923000401681?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmittedRecord({
      name: cleanName,
      phone: cleanPhone,
      serviceLabel,
      vehicle,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const whatsappSummaryHref = submittedRecord
    ? `https://wa.me/923000401681?text=${encodeURIComponent(
        `Assalam o Alaikum Kmaal Moters, my name is ${submittedRecord.name} (${submittedRecord.phone}). Service: ${submittedRecord.serviceLabel}. Vehicle/Budget: ${submittedRecord.vehicle}. ${
          clientMessage.trim() ? `Notes: ${clientMessage.trim()}` : ''
        }`
      )}`
    : SHOWROOM_INFO.whatsappPrimary;

  return (
    <div className="flex flex-col w-full">
      {/* Top Registry Accent Bar */}
      <div className="w-full bg-surface-container-high py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-secondary">
            REGISTRY REF · KM-PK-DSK-2025
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-semibold">
            DIRECT COMMUNICATIONS OPEN
          </span>
        </div>
      </div>

      {/* Hero Section: High Impact Typography & Direct Dial Banners */}
      <section className="w-full bg-surface py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center gap-2 mb-4 font-mono text-[11px] uppercase tracking-wider">
            <span className="text-on-surface">DASKA REGION SHOWROOM DISPATCH</span>
            <span className="text-secondary">/</span>
            <span className="text-secondary">CONTACT PROTOCOL 08.7</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
            <div className="lg:col-span-8">
              <h1 className="font-display font-black text-[44px] sm:text-[64px] uppercase text-on-surface tracking-tighter leading-[0.92] mb-2">
                CONTACT <span className="text-primary">KMAAL</span> MOTERS
              </h1>
              <p className="text-[18px] leading-[1.55] text-secondary max-w-2xl">
                Direct access to verified automotive leadership in Daska, Sialkot. No dispatch
                delays, no intermediaries. Dial direct or lodge an official inquiry below.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-surface-container border border-surface-dim px-4 py-3 shadow-sm flex flex-col justify-center">
                <span className="font-mono text-[10px] uppercase text-secondary">
                  HEADQUARTERS STATUS
                </span>
                <span className="font-display font-extrabold text-[20px] uppercase text-on-surface">
                  JINAH CHOWK OPEN
                </span>
                <span className="font-mono text-[11px] text-primary font-medium tabular-nums">
                  {SHOWROOM_INFO.hoursRange}
                </span>
              </div>
            </div>
          </div>

          {/* Giant Direct WhatsApp Headline Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {PARTNERS.map((partner) => (
              <a
                key={partner.id}
                href={`https://wa.me/${partner.whatsappNumber}?text=${encodeURIComponent(
                  `Assalam o Alaikum ${partner.name}, I am contacting Kmaal Moters showroom.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface-container-low hover:bg-surface-container-high border border-surface-dim transition-colors p-5 shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                    {partner.id === 'ali-hassan'
                      ? 'PRIMARY LINE · CHIEF EXECUTIVE'
                      : 'SECONDARY LINE · CO-PARTNER'}
                  </span>
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#1f8a4c] text-white">
                    WHATSAPP DIRECT
                  </span>
                </div>
                <div className="my-2">
                  <div className="font-display font-black text-[36px] sm:text-[48px] lg:text-[54px] leading-none uppercase text-on-surface group-hover:text-primary transition-colors tracking-tight tabular-nums">
                    {partner.phone}
                  </div>
                  <div className="font-display font-extrabold text-[20px] uppercase text-on-surface mt-1.5">
                    {partner.name.toUpperCase()}
                  </div>
                </div>
                <div className="pt-2 flex items-center justify-between text-secondary group-hover:text-on-surface">
                  <span className="font-mono text-[10px] uppercase">
                    {partner.id === 'ali-hassan'
                      ? 'DESK VERIFIED · SIALKOT CARRIER'
                      : 'INVENTORY PROCUREMENT · TRUTH IS OUR WORTH'}
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Directory */}
      <section className="w-full bg-surface-container-low py-10 border-y border-surface-dim">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                PERSONNEL REGISTRY
              </span>
              <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] uppercase text-on-surface">
                PARTNER DIRECTORY
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase text-secondary">
              OFFICIAL REPRESENTATIVES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="bg-surface-container-lowest border border-surface-dim p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between pb-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-secondary">
                        EXECUTIVE ID: {partner.execCode}
                      </span>
                      <h3 className="font-display font-extrabold text-[28px] uppercase text-on-surface mt-1">
                        {partner.name.toUpperCase()}
                      </h3>
                      <span className="inline-block mt-1 font-mono text-[11px] uppercase px-2 py-0.5 bg-surface-container text-on-surface font-semibold">
                        {partner.role}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary shrink-0">
                      {partner.id === 'ali-hassan' ? (
                        <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                      ) : (
                        <Handshake className="w-6 h-6" aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <div className="space-y-1 my-4 font-mono text-[11px]">
                    <div className="flex justify-between gap-2 py-1.5 bg-surface-container-low px-2.5">
                      <span className="uppercase text-secondary">CELL NUMBER</span>
                      <span className="font-bold text-on-surface tabular-nums">
                        {partner.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 py-1.5 bg-surface-container-low px-2.5">
                      <span className="uppercase text-secondary">LOCATION</span>
                      <span className="text-on-surface text-right">{partner.location}</span>
                    </div>
                    <div className="flex justify-between gap-2 py-1.5 bg-surface-container-low px-2.5">
                      <span className="uppercase text-secondary">SPECIALIZATION</span>
                      <span className="text-on-surface text-right">{partner.specialization}</span>
                    </div>
                    <div className="flex justify-between gap-2 py-1.5 bg-surface-container-low px-2.5">
                      <span className="uppercase text-secondary">LANGUAGE</span>
                      <span className="text-on-surface text-right">{partner.languages}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={partner.telHref}
                    className="flex items-center justify-center gap-1.5 bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary py-2.5 px-4 rounded font-mono text-[13px] uppercase transition-colors text-center"
                  >
                    <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
                    {partner.callButtonLabel}
                  </a>
                  <a
                    href={`https://wa.me/${partner.whatsappNumber}?text=${encodeURIComponent(
                      `Hello ${partner.name}, I am inquiring via Kmaal Moters website`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-surface-container-high text-on-surface hover:bg-on-surface hover:text-inverse-on-surface py-2.5 px-4 rounded font-mono text-[13px] uppercase transition-colors text-center"
                  >
                    <MessageCircle className="w-[17px] h-[17px]" aria-hidden="true" />
                    {partner.whatsappButtonLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Form & Operational Protocol Layout */}
      <section className="w-full bg-surface py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inquiry Ledger Sheet (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-surface-dim p-6 shadow-sm">
            <div className="flex items-center justify-between pb-2 mb-4 border-b border-surface-dim">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                  DOCUMENT NO. KM-INQ-FORM
                </span>
                <h2 className="font-display font-extrabold text-[28px] uppercase text-on-surface">
                  OFFICIAL INQUIRY ENTRY
                </h2>
              </div>
              <span className="font-mono text-[11px] text-primary uppercase font-bold">
                DASKA DESK
              </span>
            </div>

            <p className="text-[13px] text-secondary mb-6">
              Complete the ledger fields below to record your vehicle request and prepare a direct
              handover message for Ali Hassan and Muhammad Safdar.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="car_reg_hp">Leave empty</label>
                <input
                  id="car_reg_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label
                    htmlFor="fullName"
                    className="font-mono text-[10px] uppercase text-secondary mb-1"
                  >
                    01. FULL NAME / BUYER IDENTITY *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full bg-surface-container-low border border-surface-dim px-3 py-2.5 text-on-surface text-[15px] focus:bg-surface-container-highest focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="phoneNumber"
                    className="font-mono text-[10px] uppercase text-secondary mb-1"
                  >
                    02. PHONE NUMBER (WHATSAPP ACTIVE) *
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full bg-surface-container-low border border-surface-dim px-3 py-2.5 text-on-surface font-mono text-[13px] focus:bg-surface-container-highest focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label
                    htmlFor="serviceCategory"
                    className="font-mono text-[10px] uppercase text-secondary mb-1"
                  >
                    03. SERVICE SPECIFICATION *
                  </label>
                  <select
                    id="serviceCategory"
                    required
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full bg-surface-container-low border border-surface-dim px-3 py-2.5 text-on-surface font-mono text-[11px] focus:bg-surface-container-highest focus:border-on-surface focus:outline-none transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="vehicleBudget"
                    className="font-mono text-[10px] uppercase text-secondary mb-1"
                  >
                    04. VEHICLE MODEL / ESTIMATED BUDGET
                  </label>
                  <input
                    id="vehicleBudget"
                    type="text"
                    value={vehicleBudget}
                    onChange={(e) => setVehicleBudget(e.target.value)}
                    placeholder="e.g. Honda City 2021 / PKR 4.5M"
                    className="w-full bg-surface-container-low border border-surface-dim px-3 py-2.5 text-on-surface text-[15px] focus:bg-surface-container-highest focus:border-on-surface focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="clientMessage"
                  className="font-mono text-[10px] uppercase text-secondary mb-1"
                >
                  05. DETAILS, SPECIFICATIONS, OR TIMEFRAME
                </label>
                <textarea
                  id="clientMessage"
                  rows={4}
                  value={clientMessage}
                  onChange={(e) => setClientMessage(e.target.value)}
                  placeholder="Detail any specific variants, color preferences, registration requirements, or timeline..."
                  className="w-full bg-surface-container-low border border-surface-dim px-3 py-2.5 text-on-surface text-[15px] focus:bg-surface-container-highest focus:border-on-surface focus:outline-none transition-colors"
                />
              </div>

              <div className="flex items-center gap-1.5 text-secondary font-mono text-[10px] py-1">
                <Shield className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  CLIENT LEDGER PROTECTION: Your details go directly to showroom principals.
                </span>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-error-container text-on-error-container px-4 py-3 font-mono text-[12px] border border-primary-container"
                >
                  {errorMsg}
                </div>
              )}

              {submittedRecord && (
                <div
                  role="status"
                  className="bg-surface-container-highest p-4 text-on-surface border border-on-surface space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-primary font-mono text-[13px] font-bold">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>INQUIRY RECORDED ({submittedRecord.timestamp})</span>
                    </div>
                  </div>
                  <p className="text-[13px] text-secondary">
                    Thank you, <strong>{submittedRecord.name}</strong>. Your request for{' '}
                    <strong>{submittedRecord.serviceLabel}</strong> ({submittedRecord.vehicle}) is
                    ready. For immediate response, send this summary straight to our WhatsApp desk:
                  </p>
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1f8a4c] hover:bg-[#19723e] text-white px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>DISPATCH TO WHATSAPP DESK</span>
                  </a>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary px-6 py-2.5 rounded font-mono text-[13px] uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  SEND INQUIRY →
                </button>
                <span className="font-mono text-[10px] uppercase text-secondary hidden sm:inline-block">
                  KMAAL MOTERS DASKA
                </span>
              </div>
            </form>
          </div>

          {/* Showroom Specifications & Location Ledger (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-surface-container-lowest border border-surface-dim p-6 shadow-sm">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                FIELD SPECIFICATIONS
              </span>
              <h3 className="font-display font-extrabold text-[28px] uppercase text-on-surface mt-1 mb-4">
                FACILITY SCHEDULE
              </h3>
              <div className="space-y-2 font-mono text-[11px] tabular-nums">
                <div className="flex items-center justify-between py-1.5 bg-surface-container-low px-2.5">
                  <span className="uppercase text-secondary">MONDAY – SATURDAY</span>
                  <span className="font-semibold text-on-surface">09:00 AM – 08:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-1.5 bg-surface-container-low px-2.5">
                  <span className="uppercase text-secondary">SUNDAY DISPATCH</span>
                  <span className="font-semibold text-primary">BY PRIOR APPOINTMENT</span>
                </div>
                <div className="flex items-center justify-between py-1.5 bg-surface-container-low px-2.5">
                  <span className="uppercase text-secondary">FRIDAY PRAYER RECESS</span>
                  <span className="text-on-surface">01:00 PM – 02:30 PM</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-dim flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[13px] text-secondary leading-relaxed">
                  Physical test drives and chassis inspections are performed during daylight hours.
                  Vehicle documentation transfer counters open until 05:00 PM on weekdays.
                </p>
              </div>
            </div>

            <div className="bg-on-surface text-inverse-on-surface p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-secondary-fixed-dim">
                    REGIONAL INTEGRITY
                  </span>
                  <span className="font-mono text-[10px] text-primary-fixed uppercase">
                    SIALKOT DISTRICT
                  </span>
                </div>
                <div className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface mb-2">
                  “TRUTH IS OUR WORTH”
                </div>
                <p className="text-[13px] text-secondary-fixed-dim leading-relaxed">
                  Every motor listed is verified on-site. We guarantee zero meter-tampering, clear
                  legal titles, and honest physical condition logs at Jinah Chowk.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-secondary/40 flex items-center justify-between font-mono">
                <span className="text-[11px] text-inverse-on-surface">
                  DASKA · SIALKOT · GUJRANWALA
                </span>
                <span className="text-[10px] text-primary-fixed uppercase font-semibold">
                  VERIFIED
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Physical Location Ledger & Map Block */}
      <section className="w-full bg-surface-container py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                PHYSICAL GROUND ZERO
              </span>
              <h2 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-[0.96] uppercase text-on-surface">
                DASKA SHOWROOM FACILITY
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase text-secondary tabular-nums">
              COORD: 32.3242° N, 74.3503° E
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Address & Transit Details */}
            <div className="lg:col-span-4 bg-surface-container-lowest border border-surface-dim p-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase text-secondary">
                    OFFICIAL PHYSICAL ADDRESS
                  </span>
                  <div className="font-display font-extrabold text-[20px] uppercase text-on-surface mt-1">
                    JINAH CHOWK, CIRCULAR ROAD
                  </div>
                  <p className="text-[15px] text-secondary mt-1">
                    Daska, District Sialkot, Punjab 51010, Pakistan.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="py-1.5 bg-surface-container-low px-2.5">
                    <span className="font-mono text-[10px] uppercase text-secondary block">
                      KEY LANDMARK
                    </span>
                    <span className="font-mono text-[11px] font-bold text-on-surface">
                      Jinah Chowk Intersection (Opposite Commercial Axis)
                    </span>
                  </div>
                  <div className="py-1.5 bg-surface-container-low px-2.5">
                    <span className="font-mono text-[10px] uppercase text-secondary block">
                      CORRIDOR ACCESS
                    </span>
                    <span className="font-mono text-[11px] font-bold text-on-surface">
                      Directly connected to Wazirabad &amp; Sialkot Bypass roads
                    </span>
                  </div>
                  <div className="py-1.5 bg-surface-container-low px-2.5">
                    <span className="font-mono text-[10px] uppercase text-secondary block">
                      PARKING &amp; LOADING
                    </span>
                    <span className="font-mono text-[11px] font-bold text-on-surface">
                      Dedicated client inspection bay &amp; parking outside
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <a
                  href={SHOWROOM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary py-2.5 px-4 rounded font-mono text-[13px] uppercase transition-colors text-center"
                >
                  <Navigation className="w-[18px] h-[18px]" aria-hidden="true" />
                  GET DIRECTIONS (GOOGLE MAPS)
                </a>
                <a
                  href={`https://wa.me/923000401681?text=${encodeURIComponent(
                    'Send live showroom location Kmaal Moters'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 bg-surface-container-high text-on-surface hover:bg-on-surface hover:text-inverse-on-surface py-2.5 px-4 rounded font-mono text-[13px] uppercase transition-colors text-center"
                >
                  <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
                  OPEN IN WHATSAPP
                </a>
              </div>
            </div>

            {/* Map Viewport */}
            <div className="lg:col-span-8 bg-surface-container-lowest border border-surface-dim p-2.5 shadow-sm flex flex-col justify-between">
              <div className="relative w-full h-[380px] bg-surface-container-highest overflow-hidden">
                <SmartImage
                  src={SHOWROOM_IMAGES.contactMap}
                  alt="Map view of Kmaal Moters Showroom at Jinah Chowk, Circular Road, Daska"
                  fallbackTitle="Jinah Chowk, Circular Road, Daska"
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 bg-on-surface/95 text-inverse-on-surface p-3 max-w-xs shadow-md">
                  <div className="font-mono text-[10px] uppercase font-bold text-primary-fixed mb-1">
                    KMAAL MOTERS SHOWROOM
                  </div>
                  <p className="text-[13px] text-secondary-fixed-dim leading-snug">
                    Jinah Chowk, Circular Rd, Daska. Easily accessible from Gujranwala or Sambrial.
                  </p>
                  <span className="font-mono text-[10px] text-inverse-on-surface mt-2 block">
                    FLAG: DIRECT CORNER PLOT
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 bg-surface-container-lowest px-2.5 py-1 text-on-surface font-mono text-[10px] uppercase shadow-sm tabular-nums">
                  LAT 32.3242 · LON 74.3503 · PK
                </div>
              </div>

              <div className="pt-2.5 px-2 flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-secondary font-mono text-[10px] uppercase">
                  <Truck className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>SHOWROOM RECEIVES FRESH CARRIERS WEEKLY</span>
                </div>
                <a
                  href={SHOWROOM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase text-primary hover:text-on-surface transition-colors flex items-center gap-1 font-bold"
                >
                  LAUNCH NATIVE NAVIGATION
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Verification Dispatch Bar */}
      <section className="w-full bg-on-surface text-inverse-on-surface py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5 text-on-primary" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-secondary-fixed-dim block">
                URGENT INQUIRY OR AUCTION VALUATION?
              </span>
              <span className="font-display font-extrabold text-[20px] uppercase text-inverse-on-surface">
                CONTACT LEADERSHIP INSTANTLY
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="tel:03000401681"
              className="font-mono text-[13px] uppercase px-4 py-2.5 bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors tabular-nums"
            >
              ALI HASSAN: 0300-0401681
            </a>
            <a
              href="tel:03007747102"
              className="font-mono text-[13px] uppercase px-4 py-2.5 bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary transition-colors tabular-nums"
            >
              M. SAFDAR: 0300-7747102
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
