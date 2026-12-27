import React, { useEffect, useRef } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Journey from '../components/sections/Journey';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';
import ScrollToTop from '../components/ui/ScrollToTop';
import AirplaneSocial from '../components/ui/AirplaneSocial';
import { trackVisit } from '../services/analytics';

function Home() {
  const hasTrackedVisitRef = useRef(false);

  useEffect(() => {
    if (!hasTrackedVisitRef.current) {
      hasTrackedVisitRef.current = true;
      console.log('[analytics] Home useEffect triggered. Attempting single visit track.');
      trackVisit(window.location.pathname || '/');
    }

    // Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                revealOnScroll.unobserve(entry.target); // Performance: stop observing once revealed
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-up, .card, .section-header');
    animateElements.forEach(el => revealOnScroll.observe(el));

    // Cleanup
    return () => {
        revealOnScroll.disconnect();
    };
  }, []);

  return (
    <div className="page-wrapper min-h-screen flex flex-col relative">
      <Navbar />
      
      <main className="flex-grow">
        <div className="page-container">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Journey />
          <Contact />
        </div>
      </main>
      
      <Footer />
      <AirplaneSocial />
      <ScrollToTop />
      
    </div>
  );
}

export default Home;
