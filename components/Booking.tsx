import React, { useState, useRef } from 'react';
import useParallax from '../hooks/useParallax';

const Booking: React.FC = () => {
  const bookingRef = useRef<HTMLElement>(null);
  useParallax(bookingRef, 0.3);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    guests: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., API call)
    alert('Thank you for your inquiry! We will be in touch shortly.');
    setFormData({ name: '', email: '', date: '', guests: '', message: '' });
  };

  return (
    <section 
      id="booking" 
      ref={bookingRef}
      className="py-20 lg:py-32 bg-cover bg-center" 
      style={{
        backgroundImage: "url('https://plus.unsplash.com/premium_vector-1718103122165-98c3e670bb90?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500')",
        backgroundAttachment: 'fixed' // Fallback for JS disabled
      }}>
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto bg-white/90 p-8 lg:p-12 rounded-lg shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl lg:text-5xl font-bold">Start Planning</h2>
            <p className="text-lg text-gray-600 mt-4">We'd love to hear more about your dream wedding. Fill out the form below to check availability and schedule a tour.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4169E1] focus:border-[#4169E1]" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4169E1] focus:border-[#4169E1]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">Preferred Date</label>
                <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4169E1] focus:border-[#4169E1]" />
              </div>
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-gray-700">Estimated Guests</label>
                <input type="number" name="guests" id="guests" required value={formData.guests} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4169E1] focus:border-[#4169E1]" />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Tell us more...</label>
              <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4169E1] focus:border-[#4169E1]"></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="w-full bg-[#4169E1] text-white hover:bg-[#3557B4] font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105">
                Send Inquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;