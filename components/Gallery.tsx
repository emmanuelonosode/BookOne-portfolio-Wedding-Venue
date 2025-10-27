import React, { useState, useCallback, useEffect } from 'react';
import type { GalleryImage } from '../types';

const images: GalleryImage[] = [
  { id: 1, src: 'https://images.unsplash.com/photo-1624486853918-f7bd17d70321?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdlZGRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500', alt: 'Happy wedding couple portrait' },
  { id: 2, src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdlZGRpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500', alt: 'Close-up of wedding rings' },
  { id: 3, src: 'https://plus.unsplash.com/premium_photo-1664530452596-e1c17e342876?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2VkZGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500', alt: 'Bridal bouquet with various flowers' },
  { id: 4, src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2VkZGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500', alt: 'Elegant multi-tiered wedding cake' },
  { id: 5, src: 'https://images.unsplash.com/photo-1521727284875-14f6b020d1d6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdlZGRpbmclMjB2ZW51ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500', alt: 'Wedding reception table setting' },
  { id: 6, src: 'https://images.unsplash.com/photo-1708569176850-9de9aa6b179b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdlZGRpbmclMjB2ZW51ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500', alt: 'Bride getting ready in a white robe' },
  { id: 7, src: 'https://images.unsplash.com/photo-1505944357431-27579db47558?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdlZGRpbmclMjB2ZW51ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500', alt: 'Outdoor wedding ceremony arch' },
  { id: 8, src: 'https://images.unsplash.com/photo-1521543387600-c745f8e83d77?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2VkZGluZyUyMHZlbnVlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500', alt: 'Wedding invitation suite' },
  { id: 9, src: 'https://images.unsplash.com/photo-1568530873454-e4103a0b3c71?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlZGRpbmclMjBoYWxsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500', alt: 'Wedding send-off with sparklers at night' },
];


const GalleryModal: React.FC<{
  image: GalleryImage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}> = ({ image, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);
  
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative bg-white p-2 rounded-lg max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-4 -right-4 text-white bg-black/50 rounded-full w-8 h-8 flex items-center justify-center text-2xl z-10">&times;</button>
        <img src={image.src} alt={image.alt} className="object-contain max-h-[85vh] w-full rounded" />
        <button onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 text-2xl">‹</button>
        <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 text-2xl">›</button>
      </div>
    </div>
  );
};

const Gallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeModal = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);
  
  const showPrev = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => (prev! > 0 ? prev! - 1 : images.length - 1));
  }, [selectedImageIndex]);

  const showNext = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => (prev! < images.length - 1 ? prev! + 1 : 0));
  }, [selectedImageIndex]);

  return (
    <section id="gallery" className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">Captured Moments</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Browse through a collection of beautiful moments from weddings hosted at Elysian Fields.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div 
              key={image.id} 
              className="overflow-hidden rounded-lg cursor-pointer group aspect-square"
              onClick={() => openModal(index)}>
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
        {selectedImageIndex !== null && (
          <GalleryModal 
            image={images[selectedImageIndex]}
            onClose={closeModal}
            onPrev={showPrev}
            onNext={showNext}
          />
        )}
      </div>
    </section>
  );
};

export default Gallery;