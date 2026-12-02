import { CatalogueCtaSection } from './components/CatalogueCtaSection';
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

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] text-[#F8FAFC]">
      <Navbar />

      <main>
        <Hero onExploreScreensClick={() => scrollToSection('ecrans')} />
        <MetricsBar />
        <WhyLedSection />
        <ScreensSection />
        <ProcessSection />
        <PortfolioSection />
        <CatalogueCtaSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
