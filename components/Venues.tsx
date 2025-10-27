
import React, { useRef } from 'react';
import useParallax from '../hooks/useParallax';

const CheckIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4 text-[#4169E1] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Venues: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  useParallax(parallaxRef, 0.2);

  const handleVenueClick = (venueName: string) => {
    // In a real application, this would open a modal or navigate to a details page.
    alert(`Displaying more information for ${venueName}.`);
  };

  return (
    <section id="venues" className="bg-[#F5EDE4] text-[#2E2E2E] overflow-hidden">
      <div className="container mx-auto px-6 py-20 lg:py-32">
        {/* Section Heading Area */}
        <div className="text-center mb-20 lg:mb-28">
          <h2 className="text-5xl lg:text-7xl font-bold">Our Space</h2>
          <p className="text-lg mt-4 max-w-2xl mx-auto">
            Step inside Elysian Fields — where coastal elegance meets contemporary design.
          </p>
        </div>

        <div className="max-w-screen-xl mx-auto">
          {/* Venue Showcase Area */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-20 lg:mb-28">
            <div
              className="lg:col-span-3 group cursor-pointer"
              onClick={() => handleVenueClick('The Main Hall')}
              role="button"
              tabIndex={0}
            >
              <div
                ref={parallaxRef}
                className="h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:-rotate-1"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1568530873454-e4103a0b3c71?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlZGRpbmclMjBoYWxsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500')",
                }}
              ></div>
            </div>
            <div
              className="lg:col-span-2 group cursor-pointer"
              onClick={() => handleVenueClick('The Detail View')}
              role="button"
              tabIndex={0}
            >
              <div className="h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl relative transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-1">
                <img
                  src="https://images.unsplash.com/photo-1708569176850-9de9aa6b179b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdlZGRpbmclMjB2ZW51ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
                  alt="Elegant table setting"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-lg italic">Designed for relaxation & sophistication.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details/Description Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-20 lg:mb-28">
            <div className="text-lg leading-relaxed">
              <p>
                Our sanctuary is meticulously crafted with warm, natural materials and bathed in soft, ambient light. From the moment you arrive, you'll be enveloped in an atmosphere of tranquility. Every detail, from the plush seating to the curated art, is chosen to enhance your experience of peace and luxury.
              </p>
            </div>
            <div>
              <ul className="space-y-4">
                <li className="flex items-center text-lg">
                  <CheckIcon />
                  <span>Private suites for ultimate comfort</span>
                </li>
                <li className="flex items-center text-lg">
                  <CheckIcon />
                  <span>Abundant natural lighting</span>
                </li>
                <li className="flex items-center text-lg">
                  <CheckIcon />
                  <span>Complimentary refreshments & WiFi</span>
                </li>
                <li className="flex items-center text-lg">
                  <CheckIcon />
                  <span>State-of-the-art ventilation system</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Booking Call-to-Action (CTA) */}
          <div className="text-center">
            <a href="#booking" className="inline-block bg-[#4169E1] hover:bg-[#3557B4] text-white font-bold py-4 px-10 rounded-lg text-lg transition-all duration-300 transform hover:shadow-xl hover:-translate-y-1">
              Book a Visit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Venues;