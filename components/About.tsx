import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1595839695126-97a6e1a3a3b5?q=80&w=1920&auto=format&fit=crop" alt="Elegant wedding venue estate" className="rounded-lg shadow-2xl object-cover w-full h-full" />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Nestled in the heart of wine country, Elysian Fields was born from a dream to create the most enchanting wedding experiences. Our estate, with its lush gardens and historic architecture, has been meticulously restored to offer a blend of classic charm and modern luxury.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe every love story is unique, and our dedicated team is here to ensure your celebration is a perfect reflection of yours. From intimate ceremonies to grand receptions, we provide a breathtaking backdrop for memories that will last a lifetime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;