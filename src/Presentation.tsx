import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from './slides';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide]);

  return (
    <div className="w-full h-screen bg-slate-100 flex flex-col">
      <div className="flex-1 min-h-0 bg-white shadow-lg m-4 rounded-lg overflow-y-auto relative">
        {slides[currentSlide].content}

        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            disabled={currentSlide === 0}
            className="p-2 rounded bg-slate-800/80 text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            disabled={currentSlide === slides.length - 1}
            className="p-2 rounded bg-slate-800/80 text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Presentation;

