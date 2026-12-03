import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CarListing, GalleryItem, PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CarDetailModal } from './components/CarDetailModal';
import { GalleryModal } from './components/GalleryModal';
import { PrivacyModal } from './components/PrivacyModal';
import { HomePage } from './pages/HomePage';
import { OurCarsPage } from './pages/OurCarsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'our-cars',
  'gallery',
  'services',
  'about-us',
  'contact-us',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      setActivePage(VALID_PAGES.includes(next) ? next : 'home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, options?: { serviceKey?: string }) => {
      if (options?.serviceKey) {
        setPreselectedService(options.serviceKey);
      } else if (page !== 'contact-us') {
        setPreselectedService(undefined);
      }
      setActivePage(page);
      window.location.hash = page === 'home' ? '' : page;
      window.scrollTo(0, 0);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="w-full pt-[76px] bg-background flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={handleNavigate} onSelectCar={setSelectedCar} />
        )}
        {activePage === 'our-cars' && <OurCarsPage onSelectCar={setSelectedCar} />}
        {activePage === 'gallery' && (
          <GalleryPage
            onSelectGalleryItem={setSelectedGalleryItem}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {activePage === 'about-us' && <AboutUsPage onNavigate={handleNavigate} />}
        {activePage === 'contact-us' && (
          <ContactUsPage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenPrivacy={() => setPrivacyOpen(true)} />

      <CarDetailModal car={selectedCar} onClose={() => setSelectedCar(null)} />
      <GalleryModal item={selectedGalleryItem} onClose={() => setSelectedGalleryItem(null)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <Analytics />
    </div>
  );
}
