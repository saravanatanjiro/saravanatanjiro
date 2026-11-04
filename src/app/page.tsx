import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import EventsStrip from '@/components/sections/EventsStrip';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import StatsBand from '@/components/sections/StatsBand';
import Skills from '@/components/sections/Skills';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EventsStrip />
        <About />
        <Projects />
        <StatsBand />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
