export type PageId =
  | 'home'
  | 'our-cars'
  | 'gallery'
  | 'services'
  | 'about-us'
  | 'contact-us';

export type VehicleCondition = 'NEW' | 'USED';
export type VehicleMake = 'toyota' | 'honda' | 'suzuki' | 'kia' | 'hyundai' | 'lexus';

export interface CarListing {
  id: string;
  listingNumber: string;
  title: string;
  shortTitle: string;
  make: VehicleMake;
  makeLabel: string;
  bodyType: string;
  status: VehicleCondition;
  year: string;
  modelGrade: string;
  engineShort: string;
  transmissionShort: string;
  fuel: string;
  mileage: string;
  drive?: string;
  marketPrice?: string;
  features?: string;
  summarySpecs: string;
  registration: string;
  fileBadge: string;
  inspectionNote: string;
  engineFull: string;
  transmissionFull: string;
  color: string;
  fileStatus: string;
  odometerAudit: string;
  image: string;
}

export type GalleryCategory = 'lot' | 'sedans' | 'suvs';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  colSpanClass: string;
  imageHeightClass: string;
  isFeature?: boolean;
  tag: string;
  locationBadge?: string;
  priceBadge?: string;
  bottomBadge?: string;
  categoryEyebrow: string;
  title: string;
  subtitle?: string;
  footerLeft?: string;
  footerRight?: string;
  specs: Array<{ label: string; value: string; highlight?: boolean }>;
  date: string;
  lot: string;
  condition: string;
  vin: string;
  image: string;
  alt: string;
}

export interface ServiceItem {
  code: string;
  categoryCode: string;
  classification: string;
  title: string;
  homeTitle: string;
  homeSummary: string;
  description: string;
  contactServiceKey: 'buy' | 'sell' | 'exchange' | 'inspection' | 'transfer';
  rows: Array<{ label: string; value: string; highlight?: boolean }>;
  actionLabel: string;
  actionSubLabel: string;
  phone: string;
  isPrimaryAction?: boolean;
}

export interface PartnerInfo {
  id: string;
  execCode: string;
  role: string;
  name: string;
  phone: string;
  telHref: string;
  whatsappNumber: string;
  location: string;
  specialization: string;
  languages: string;
  callButtonLabel: string;
  whatsappButtonLabel: string;
}
