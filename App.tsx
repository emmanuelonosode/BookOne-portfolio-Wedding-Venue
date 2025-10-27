
import React, { useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Venues from './components/Venues';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollSpy from './hooks/useScrollSpy';

const sections = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About Us' },
  { id: 'venues', name: 'Our Space' },
  { id: 'gallery', name: 'Gallery' },
  { id: 'testimonials', name: 'Testimonials' },
  { id: 'booking', name: 'Bookings' },
  { id: 'contact', name: 'Contact' },
];

const App: React.FC = () => {
  const sectionIds = sections.map(s => s.id);
  const activeSection = useScrollSpy(sectionIds);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) {
          observer.unobserve(ref);
        }
      });
    };
  }, []);
  
  const setRef = (el: HTMLElement | null, index: number) => {
    sectionRefs.current[index] = el;
  };

  return (
    <div className="bg-[#F5EDE4] text-[#2E2E2E]">
      <Header sections={sections} activeSection={activeSection} />
      <main>
        <div ref={(el) => setRef(el, 0)}>
          <Hero />
        </div>
        <div ref={(el) => setRef(el, 1)} className="fade-in">
          <About />
        </div>
        <div ref={(el) => setRef(el, 2)} className="fade-in">
          <Venues />
        </div>
        <div ref={(el) => setRef(el, 3)} className="fade-in">
          <Gallery />
        </div>
        <div ref={(el) => setRef(el, 4)} className="fade-in">
          <Testimonials />
        </div>
        <div ref={(el) => setRef(el, 5)} className="fade-in">
          <Booking />
        </div>
        <div ref={(el) => setRef(el, 6)} className="fade-in">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;