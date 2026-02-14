import { useEffect, useState, useMemo, useRef } from 'react';
import { ArtPiece } from "./ArtCarousel";
import { ArtModal } from './ArtModal';
import mbariPresent from '@/assets/mbari-present.mov';
import mbariPresentMobile from '@/assets/mbari-present-wide.mov';
import mbariDeck1 from '@/assets/mbari-deck-1.jpg';
import mbariDeck2 from '@/assets/mbari-deck-2.jpg';
import mbariDeck3 from '@/assets/mbari-deck-3.jpg';
import mbariDeck4 from '@/assets/mbari-deck-4.jpg';
import mbariDeck5 from '@/assets/mbari-deck-5.jpg';
import mbariDeck6 from '@/assets/mbari-deck-6.jpg';
import mbariDeck7 from '@/assets/mbari-deck-7.jpg';
import mbariDeck8 from '@/assets/mbari-deck-8.jpg';
import mbariDeck9 from '@/assets/mbari-deck-9.jpg';



export const Mbari = () => {
  const [selectedSlide, setSelectedSlide] = useState<ArtPiece | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: scrollContainerRef.current.scrollWidth,
        behavior: 'smooth',
      });
    }
  };
  return (
    <div className='flex md:h-[75%] h-[85%] w-full bg-black p-6 '>
      <div ref={scrollContainerRef} className="flex flex-row snap-x snap-mandatory w-full overflow-x-auto no-scrollbar">
        <div className='flex-none md:flex md:flex-row w-full h-full'>
          {/* Panel 1 — 50% of viewport */}
          <div className="flex-none md:w-[50%] w-full snap-start pr-10 font-light opacity-80">
            <h3>ROLE</h3>
            <p className="opacity-60 text-xs">
              Creative Director, Designer, Developer
            </p>
            <h3 className="mt-4">PROJECT</h3>
            <p className="opacity-60 text-xs">Mbari Club is a project exploring my interests in fashion, design, art and culture.

              The project draws from the African Diaspora. It’s an experiment in how culture, storytelling, and well crafted interfaces can work together to create a sentimental product.
            </p>
            <button onClick={() => scrollToEnd()} className='flex justify-center items-center mt-10 hover:cursor-pointer hover:scale-105 transition-all duration-300'>
              <h3 className='mr-4'>more</h3>
              <svg className="rotate-180" fill="white" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.955 511.955" xmlSpace="preserve">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                  <g>
                    <g>
                      <path d="M511.813,254.103c-0.96-5.227-5.653-10.853-10.88-8.853H36.293l195.2-195.093c4.053-4.267,3.947-10.987-0.213-15.04 c-4.16-3.947-10.667-3.947-14.827,0L3.12,248.45c-4.16,4.16-4.16,10.88,0,15.04l213.333,213.333 c4.267,4.053,10.987,3.947,15.04-0.213c3.947-4.16,3.947-10.667,0-14.827l-195.2-195.2h464.96 C507.76,266.583,512.88,260.717,511.813,254.103z"></path>
                    </g>
                  </g>
                </g>
              </svg>
            </button>
          </div>

          {/* Panel 2 — 50% of viewport */}
          <video
            playsInline
            src={window.innerWidth < 768 ? mbariPresentMobile : mbariPresent}
            autoPlay
            loop
            muted
            className="flex-none rounded-tl-xl rounded-bl-xl opacity-80 md:h-full self-end mt-6 md:mt-0"
          />
        </div>
        {/* Panel 3 — 100% of viewport */}
        <div className="flex-none w-[100%] md:h-full bg-black overflow-y-auto snap-start">
          {[mbariDeck1, mbariDeck2, mbariDeck3, mbariDeck4, mbariDeck5, mbariDeck6, mbariDeck7, mbariDeck8, mbariDeck9].map((src, i) => (
            <div
              onClick={() => setSelectedSlide({ id: i + 1, image: src })}
              key={i} className="px-4 mb-4 cursor-pointer transition-transform duration-300 hover:scale-95"
            >
              <img
                src={src}
                alt={`Mbari deck ${i + 1}`}
                className="w-full"
              />
            </div>
          ))}
        </div>
        <ArtModal
          art={selectedSlide}
          isOpen={!!selectedSlide}
          onClose={() => setSelectedSlide(null)}
        />
      </div>
    </div>
  );
};