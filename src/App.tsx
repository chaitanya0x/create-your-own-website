import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ThemeToggle } from './components/ThemeToggle';
import {
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  getNextTheme,
  resolveInitialTheme,
  type ThemeMode,
} from './utils/theme';

export default function App() {
  const [selectedWebsiteType, setSelectedWebsiteType] = useState<string>('Business Website');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return resolveInitialTheme(stored, prefersDark);
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#060A13] dark:text-slate-100 overflow-x-hidden transition-colors duration-200">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedWebsiteType} />
        <WhyChooseSection />
        <ProcessSection />
        <PricingSection />
        <PortfolioSection onSelectProjectType={setSelectedWebsiteType} />
        <TestimonialsSection />
        <ContactSection preselectedWebsiteType={selectedWebsiteType} />
      </main>
      <Footer />
      <ThemeToggle theme={theme} onToggle={() => setTheme((prev) => getNextTheme(prev))} />
      <FloatingWhatsAppButton />
    </div>
  );
}
