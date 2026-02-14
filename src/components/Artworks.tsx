import { useEffect, useState, useMemo, useRef } from 'react';
import { ArtPiece } from "./ArtCarousel";
import adamah from '@/assets/adamah.png';
import detroitRed from '@/assets/detroitRed.jpg';
import god from '@/assets/god.png';
import luther from '@/assets/luther.png';
import sweetTay from '@/assets/sweet-tay.png';
import story from '@/assets/story.png';
import brightSide from '@/assets/bright-side.png';
import { Responsive, useContainerWidth } from 'react-grid-layout';
import { ArtModal } from './ArtModal';
import { Button } from './ui/button';

const ARTWORK_CONFIGS = {
  "artwork-1": {
    mobileClosed: { i: "artwork-1", x: 0, y: 0, w: 1.5, h: 1.4, static: true },
    desktopClosed: { i: "artwork-1", x: 0, y: 0, w: 1, h: .95, static: true },
  },
  "artwork-2": {
    mobileClosed: { i: "artwork-2", x: 1.5, y: 0, w: 1.5, h: 1.73 },
    desktopClosed: { i: "artwork-2", x: 1.5, y: 0, w: 2, h: 2.33 },
  },
  "artwork-3": {
    mobileClosed: { i: "artwork-3", x: 0, y: 1.5, w: 1.5, h: 1.75 },
    desktopClosed: { i: "artwork-3", x: 0, y: 0, w: 1, h: 1.17 },
  },
  "artwork-4": {
    mobileClosed: { i: "artwork-4", x: 1.5, y: 2, w: 1.5, h: 1.38 },
    desktopClosed: { i: "artwork-4", x: 1, y: 6, w: 1, h: 1 },
  },
  "artwork-5": {
    description: "",
    url: "https://mbari.club",
    tags: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
    mobileClosed: { i: "artwork-5", x: 0, y: 3, w: 1.5, h: 1.68 },
    desktopClosed: { i: "artwork-5", x: 0, y: 2, w: 1, h: 1.13 },
  },
  "artwork-6": {
    mobileClosed: { i: "artwork-6", x: 1.5, y: 4, w: 1.5, h: 1.9 },
    desktopClosed: { i: "artwork-6", x: 0, y: 7, w: 1, h: 1.4 },
  },
  "artwork-7": {
    mobileClosed: { i: "artwork-7", x: 0, y: 5, w: 1.5, h: 1.2 },
    desktopClosed: { i: "artwork-7", x: 2, y: 7, w: 1, h: 1.6 },
  },
};

function generateArtworkLayout(expandedBlocks: Record<string, boolean>) {
  const blocks = Object.keys(ARTWORK_CONFIGS);
  return {
    md: blocks.map(blockId => {
      const config = ARTWORK_CONFIGS[blockId];
      return config.desktopClosed;
    }),
    sm: blocks.map(blockId => {
      const config = ARTWORK_CONFIGS[blockId];
      return config.mobileClosed;
    })
  };
}

const ARTWORKS = [
  {
    id: 1,
    image: brightSide,
    title: "Bright Side",
    description: "Theres no better mask than a smile.",
  },
  {
    id: 2,
    image: adamah,
    title: "Adamah",
    description: "Adamah means ground and earth. This is a painting of Adam being created from the earth.",
  },
  {
    id: 3,
    image: detroitRed,
    title: "Detroit Red",
    description: "This painting is a portrait of a young Malcolm X. Going by the name Detroit Red he imagined he would die a violent death like his father. This premonition came to fruition.",
  },
  {
    id: 4,
    image: sweetTay,
    title: "Sweet Tay",
    description: "This pose features the Holy Trinity hand gesture featured in many renaissance paintings depicting Jesus. I was raised primarily around my sisters and mother so the role of a black woman feels divine in many ways.",
  },
  {
    id: 5,
    image: god,
    title: "Divine Intervention",
    description: "This painting is an abstraction of The Creation of Adam by Michelangelo. At the time when I painted this I was unpacking the human traits I associated with God due to the images of the older white gentleman I saw in my bible study books. The abstraction allowed me to digest it conceptually.",
  },
  {
    id: 6,
    image: luther,
    title: "Luther Vandross dance with my father",
    description: "Luther description",
  },
  {
    id: 7,
    image: story,
    title: "Story",
    description: "This painting depicts my childhood. A distorted family photo is rendered in the top right. It also shows the formation of a vision of christ in the lower segment",
  },
];

export const Artworks = ({ handleToggle }: { handleToggle: () => void }) => {
  const [expandedArtworkBlocks, setExpandedArtworkBlocks] = useState({
    "artwork-1": false,
    "artwork-2": false,
    "artwork-3": false,
    "artwork-4": false,
    "artwork-5": false,
    "artwork-6": false,
    "artwork-7": false,
  });
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const artworkLayout = useMemo(() => generateArtworkLayout(expandedArtworkBlocks), [expandedArtworkBlocks]);

  const { width: artWidth, containerRef: artContainerRef, mounted: artMounted } = useContainerWidth();
  console.log("JERE")

  return (
    <div ref={artContainerRef} className='flex-none relative flex-col border border-white/20 rounded-lg w-full overflow-y-scroll'>
      <div className='flex flex-row justify-between items-center'><p className='text-white p-8 ballet-regular text-6xl'>Artwork</p>
      <Button onClick={handleToggle} variant="default" className='rounded-none border solid border-white bg-transparent text-black rounded-sm hover:bg-transparent hover:scale-105 transition-all duration-300 rounded-full p-2 mr-4'>
        <svg viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
          <g id="SVGRepo_iconCarrier">
            <path d="M3 21.32L21 3.32001" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M3 3.32001L21 21.32" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
          </g>
        </svg>
      </Button></div>
      {artMounted && (
        <Responsive
          width={artWidth}
          layouts={artworkLayout}
          breakpoints={{ sm: 200, md: 477, lg: 1024, xl: 1280 }}
          cols={{ lg: 3, md: 3, sm: 3, xl: 3 }}
          rowHeight={artWidth / 3}
          margin={[10, 10]}
          dragConfig={{
            enabled: false
          }}
        >
          {
            ARTWORKS.map((artwork, i) => (
              <div
                key={`artwork-${i + 1}`}
                className="cursor-pointer transition-transform duration-300 hover:scale-95 overflow-hidden"
                onClick={() => setSelectedArt({ id: i + 1, image: artwork.image, title: artwork.title, description: artwork.description })}
              >
                {/* Remove overflow-hidden, add padding for scale space */}
                <img
                  src={artwork.image}
                  alt={`Artwork ${i + 1}`}
                />
              </div>
            ))
          }
        </Responsive>
      )}
      <ArtModal
        art={selectedArt}
        isOpen={!!selectedArt}
        onClose={() => setSelectedArt(null)}
      />
    </div>
  );
};