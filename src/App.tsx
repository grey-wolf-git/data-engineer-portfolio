import React from 'react';
import { CanvasBackground } from './components/CanvasBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResumePage } from './components/ResumePage';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ExperienceComponent } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [view, setView] = React.useState<'home' | 'resume'>('home');

  if (view === 'resume') {
    return <ResumePage onBack={() => setView('home')} />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 font-sans antialiased custom-scroll">
      <CanvasBackground />

      <Navbar onOpenResume={() => setView('resume')} />

      <main className="relative z-10">
        <Hero onOpenResume={() => setView('resume')} />
        <Stats />
        <About />
        <Skills />
        <ExperienceComponent />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;