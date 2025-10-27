import React, { useRef } from 'react';
import useParallax from '../hooks/useParallax';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  useParallax(heroRef, 0.4);

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="h-screen flex items-center justify-center relative bg-cover bg-center" 
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop')",
        backgroundAttachment: 'fixed' // Fallback for JS disabled
      }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center text-white p-6">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold mb-4 tracking-wider leading-tight">
          Begin Your Forever
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
          Discover a place where timeless elegance meets natural beauty, creating the perfect canvas for your unforgettable day.
        </p>
        <a href="#booking" className="bg-[#4169E1] text-white hover:bg-[#3557B4] font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105">
          Book a Tour
        </a>
      </div>
    </section>
  );
};

export default Hero;
