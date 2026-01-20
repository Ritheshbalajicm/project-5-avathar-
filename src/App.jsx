import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Embers } from './components/Embers';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LoreArchive } from './components/LoreArchive';
import { World } from './components/World';
import { Characters } from './components/Characters';
import { Media } from './components/Media';
import { CTA, Footer } from './components/CTA';
import { HUD } from './components/HUD';
import { TicketModal } from './components/TicketModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Timeline } from './components/Timeline';
import { CharacterCompare } from './components/CharacterCompare';
import { useEasterEggs, EasterEggOverlay, SecretPortal } from './components/EasterEggs';
import { GamesHub } from './components/GamesHub';
import { CharacterQuiz } from './components/CharacterQuiz';
import { DecryptionPuzzle } from './components/DecryptionPuzzle';
import { MemoryGame } from './components/MemoryGame';
import { InteractiveMap } from './components/InteractiveMap';
import { FloatingActions } from './components/FloatingActions';
import { TrailerLightbox } from './components/TrailerLightbox';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { BoxOffice } from './components/BoxOffice';
import { BehindTheScenes } from './components/BehindTheScenes';
// Premium Visual Components
import { VolcanoParticles } from './components/VolcanoParticles';
import { AvatarNameGenerator } from './components/AvatarNameGenerator';
import { SectionHeading } from './components/SectionHeading';
// New Premium Components
import { ScrollProgress } from './components/ScrollAnimations';
import { FireDivider, OrbDivider } from './components/SectionDividers';
import { FanArtGallery } from './components/FanArtGallery';
// Social Share
import { FloatingShareButton } from './components/SocialShare';
// 3D Globe
import { PandoraGlobe } from './components/PandoraGlobe';
import './index.css';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [activeGame, setActiveGame] = useState(null);
  const { konamiTriggered, secretMessage } = useEasterEggs();

  const handleGameSelect = (gameId) => setActiveGame(gameId);
  const closeGame = () => setActiveGame(null);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen text-white selection:bg-magma-red selection:text-white" style={{ backgroundColor: '#030304', minHeight: '100vh' }}>
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Easter Egg Effects */}
      <EasterEggOverlay message={secretMessage} />
      <SecretPortal isActive={konamiTriggered} />

      {/* Animated Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.08, 0.15, 0.08]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -left-1/4 w-[80%] h-[80%] bg-magma-red/20 blur-[200px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.12, 0.05]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -right-1/4 w-[70%] h-[70%] bg-accent-blue/15 blur-[200px] rounded-full"
        />
      </div>

      {/* Film Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[100] opacity-[0.02]"
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />

      <CustomCursor />
      <Embers />
      <HUD />
      <Navbar onTicketClick={() => setIsTicketModalOpen(true)} />

      {/* Floating Share Button */}
      <FloatingShareButton />

      <FloatingActions
        onTicketClick={() => setIsTicketModalOpen(true)}
        onGamesClick={() => handleGameSelect('quiz')}
        onMapClick={() => handleGameSelect('map')}
      />

      <main className="relative z-10">
        {/* Hero with 3D Volcano Particles */}
        <div className="relative">
          <VolcanoParticles />
          <Hero onTrailerClick={() => setIsTrailerOpen(true)} />
        </div>

        {/* Fire Divider */}
        <FireDivider />

        <ReviewsCarousel />
        <BoxOffice />

        {/* Orb Divider */}
        <OrbDivider />

        <LoreArchive />
        <World />

        {/* 3D Interactive Globe */}
        <PandoraGlobe />

        <FireDivider />

        <Timeline />
        <Characters onCompareClick={() => setIsCompareOpen(true)} />
        <BehindTheScenes />

        <OrbDivider />

        <GamesHub onGameSelect={handleGameSelect} />

        {/* Fan Art Gallery */}
        <FanArtGallery />

        <FireDivider />

        {/* Fun Feature: Name Generator */}
        <section id="fun-features" className="py-24" style={{ backgroundColor: '#0a0a0c' }}>
          <div className="max-w-2xl mx-auto px-6 md:px-8">
            <SectionHeading subtitle="DISCOVER YOUR IDENTITY" centered>Na'vi Name Generator</SectionHeading>
            <div className="mt-12">
              <AvatarNameGenerator />
            </div>
          </div>
        </section>

        <OrbDivider />

        <Media />
        <CTA />
      </main>

      <Footer />

      {/* Modals */}
      <TicketModal
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
      />
      <CharacterCompare
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
      />
      <TrailerLightbox
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
      />

      {/* Game Modals */}
      <CharacterQuiz isOpen={activeGame === 'quiz'} onClose={closeGame} />
      <MemoryGame isOpen={activeGame === 'memory'} onClose={closeGame} />
      <DecryptionPuzzle isOpen={activeGame === 'decrypt'} onClose={closeGame} />
      <InteractiveMap isOpen={activeGame === 'map'} onClose={closeGame} />
    </div>
  );
};

export default App;
