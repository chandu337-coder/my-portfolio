import { MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { CredentialsSection } from './components/sections/CredentialsSection';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeStrip } from './components/sections/MarqueeStrip';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { StackSection } from './components/sections/StackSection';
import { NoiseOverlay } from './components/ui/NoiseOverlay';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <NoiseOverlay />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <StackSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}

export default App;
