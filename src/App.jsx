import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Machinery } from './components/Machinery';
import { GoogleReviews } from './components/GoogleReviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));

    const revealVisibleOrPassed = () => {
      const viewportLimit = window.innerHeight * 0.96;
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportLimit) {
            el.classList.add('is-visible');
          }
        }
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    revealVisibleOrPassed();
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });

    // Active nav highlight observer
    const sections = document.querySelectorAll('main section[id]');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
      window.removeEventListener('scroll', revealVisibleOrPassed);
    };
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Services onSelectService={setPreselectedService} />
        <Gallery onEnquireItem={setPrefilledNote} />
        <WhyChooseUs />
        <Machinery />
        <GoogleReviews />
        <Contact preselectedService={preselectedService} prefilledNote={prefilledNote} />
      </main>
      <Footer onSelectService={setPreselectedService} />
      <WhatsAppFloat />
    </>
  );
}

export default App;
