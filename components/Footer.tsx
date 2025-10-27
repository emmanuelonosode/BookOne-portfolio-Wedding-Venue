import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#3D405B] text-white">
      <div className="container mx-auto px-6 py-8 text-center">
        <p className="text-2xl font-bold tracking-wider font-['Cormorant_Garamond'] mb-4">Elysian Fields</p>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="hover:text-[#4169E1] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#4169E1] transition-colors">Facebook</a>
          <a href="#" className="hover:text-[#4169E1] transition-colors">Pinterest</a>
        </div>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Elysian Fields Venue. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;