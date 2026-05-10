import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PainPointSection } from './components/PainPointSection';
import { SolutionSection } from './components/SolutionSection';
import { SocialProofSection } from './components/SocialProofSection';
import { CtaSection } from './components/CtaSection';

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <PainPointSection />
        <SolutionSection />
        <SocialProofSection />
      </main>
      <CtaSection />
    </div>
  );
}

export default App;
