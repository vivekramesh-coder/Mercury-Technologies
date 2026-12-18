import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import SolutionsSection from './components/SolutionsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceOption) => {
      setSelectedService(serviceOption);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="app-shell">
      <Navbar onNavigate={scrollToSection} />
      <main>
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <SolutionsSection onNavigate={scrollToSection} />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
