import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MetricsBar } from './components/MetricsBar';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ScreensSection } from './components/ScreensSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhyLedSection } from './components/WhyLedSection';
import type { LedScreen } from './data/vistaData';

export default function App() {
  const [selectedScreen, setSelectedScreen] = useState<LedScreen | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectScreen = (screen: LedScreen) => {
    setSelectedScreen(screen);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] text-[#F8FAFC]">
      <Navbar onQuoteClick={() => scrollToSection('contact')} />

      <main>
        <Hero
          onQuoteClick={() => scrollToSection('contact')}
          onExploreScreensClick={() => scrollToSection('ecrans')}
        />
        <MetricsBar />
        <WhyLedSection />
        <ScreensSection onSelectScreen={handleSelectScreen} />
        <ProcessSection />
        <PortfolioSection />
        <ContactSection
          selectedScreen={selectedScreen}
          onClearSelectedScreen={() => setSelectedScreen(null)}
        />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
