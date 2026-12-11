import { MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { MarqueeStrip } from './components/sections/MarqueeStrip';
import { HeroSection } from './components/sections/HeroSection';
import { TheorySection } from './components/sections/TheorySection';
import { LabSection } from './components/sections/LabSection';
import { ReferencesSection } from './components/sections/ReferencesSection';
import { TheoryTopicPage } from './theory/TheoryTopicPage';
import { LabExperimentPage } from './lab/LabExperimentPage';
import { useTheoryRoute } from './theory/useTheoryRoute';
import { useLabRoute } from './lab/useLabRoute';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { ParticleField } from './components/ui/ParticleField';

function App() {
  const { topic } = useTheoryRoute();
  const { experiment } = useLabRoute();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ParticleField />
      <NoiseOverlay />
      <Navbar />

      {topic ? (
        <main id="main-content">
          <TheoryTopicPage topic={topic} />
        </main>
      ) : experiment ? (
        <main id="main-content">
          <LabExperimentPage experiment={experiment} />
        </main>
      ) : (
        <main id="main-content">
          <HeroSection />
          <MarqueeStrip />
          <TheorySection />
          <LabSection />
          <ReferencesSection />
        </main>
      )}

      <Footer />
    </MotionConfig>
  );
}

export default App;
