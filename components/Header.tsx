import React, { useState, useEffect } from 'react';

interface HeaderProps {
  sections: { id: string; name: string }[];
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ sections, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinks: React.FC<{ isTransparent: boolean }> = ({ isTransparent }) => (
    <>
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={() => setIsMenuOpen(false)}
          className={`px-4 py-2 text-sm transition-colors duration-300 ${
            activeSection === section.id
              ? 'text-[#4169E1] font-semibold'
              : isTransparent
              ? 'text-white hover:text-gray-200'
              : 'text-[#2E2E2E] hover:text-[#4169E1]'
          }`}
        >
          {section.name}
        </a>
      ))}
    </>
  );

  const isTransparent = !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F5EDE4]/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold tracking-wider transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-[#2E2E2E]'}`}>
          Elysian Fields
        </a>
        
        <nav className="hidden md:flex items-center space-x-2">
          <NavLinks isTransparent={isTransparent} />
        </nav>
        
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`focus:outline-none transition-colors duration-300 ${isTransparent ? 'text-white' : 'text-[#2E2E2E]'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-[#F5EDE4] pb-4">
          <nav className="flex flex-col items-center space-y-2">
            <NavLinks isTransparent={false} />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;