import { useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import NavyService from './components/NavyService';
import FeaturedWorks from './components/FeaturedWorks';
import PhotoJournal from './components/PhotoJournal';
import Achievements from './components/Achievements';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  // Initialize smooth scrolling
  useLenis();

  // The browser can resolve a shared section link before React mounts its target.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const scrollToSection = () => {
      if (window.location.hash === hash && window.scrollY === 0) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      }
    };
    if (document.readyState === 'complete') scrollToSection();
    else window.addEventListener('load', scrollToSection, { once: true });
    return () => window.removeEventListener('load', scrollToSection);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <NavyService />
        <FeaturedWorks />
        <PhotoJournal />
        <Achievements />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
