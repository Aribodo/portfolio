import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArtModal } from "./ArtModal";

export interface ArtPiece {
  id: number;
  image: string;
  title?: string;
  description?: string;
}

interface ArtCarouselProps {
  artworks: ArtPiece[];
}

export const ArtCarousel = ({ artworks }: ArtCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? artworks.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === artworks.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <div className="relative w-full max-w-6xl mx-auto">
        {/* Main Carousel */}
        <div 
          className="relative aspect-video overflow-hidden rounded-2xl art-shadow cursor-pointer group"
          onClick={() => setSelectedArt(artworks[currentIndex])}
        >
          <div
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {artworks.map((art) => (
              <div
                key={art.id}
                className="min-w-full h-full"
              >
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gallery-overlay/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:scale-110 transition-all duration-200"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:scale-110 transition-all duration-200"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {artworks.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-primary gallery-glow"
                  : "w-2 bg-muted hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Title */}
        <div className="mt-6 text-center">
          <h2 className="text-2xl font-semibold text-foreground">
            {artworks[currentIndex].title}
          </h2>
        </div>
      </div>

      {/* Modal */}
      <ArtModal
        art={selectedArt}
        isOpen={!!selectedArt}
        onClose={() => setSelectedArt(null)}
      />
    </>
  );
};
