import { useEffect, type RefObject } from 'react';

const useParallax = (ref: RefObject<HTMLElement>, speed: number): void => {
  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const yPos = -(window.scrollY * speed);
        ref.current.style.backgroundPosition = `center ${yPos}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [ref, speed]);
};

export default useParallax;
