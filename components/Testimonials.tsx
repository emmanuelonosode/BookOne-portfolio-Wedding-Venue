
import React from 'react';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "Our wedding at Elysian Fields was nothing short of a fairytale. The venue is stunning, and the staff went above and beyond to make our day perfect. We couldn't have asked for a more magical experience.",
    author: "Jessica & Tom",
    date: "October 2023",
  },
  {
    quote: "From the first tour to the final send-off, everything was flawless. The attention to detail is impeccable. Our guests are still raving about how beautiful the venue was. Truly the best day of our lives!",
    author: "Emily & David",
    date: "June 2023",
  },
  {
    quote: "Choosing Elysian Fields was the best decision we made for our wedding. The team was incredible to work with, and the grounds provided the most romantic backdrop for our photos. Highly recommend!",
    author: "Sophia & Liam",
    date: "September 2022",
  },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center">
    <p className="text-gray-600 italic text-lg mb-6">"{testimonial.quote}"</p>
    <p className="font-bold text-xl text-[#3D405B]">{testimonial.author}</p>
    <p className="text-sm text-gray-400">{testimonial.date}</p>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">Words of Love</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Hear from couples who celebrated their special day with us.</p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
