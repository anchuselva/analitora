import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import LiveDemoSection from './components/LiveDemoSection';
import HowItWorksSection from './components/HowItWorksSection';
import ApplicationsSection from './components/ApplicationsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FaqAndContactSection from './components/FaqAndContactSection';
import Footer from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#0F1714]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <LiveDemoSection />
        <HowItWorksSection />
        <ApplicationsSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqAndContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
