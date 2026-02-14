import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import mbariText from "@/assets/mbari-text.png";
import { Responsive, useContainerWidth } from 'react-grid-layout';
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { ProjectCard } from './ProjectCard';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';
import earForitPresent from '@/assets/Earforit-present.mov';
import earForitPresentMobile from '@/assets/earforit-present-wide.mov';
import { Mbari } from './Mbari';
import { Artworks } from './Artworks';
import profileImage from '@/assets/profile-image.png';
import logo from '@/assets/logo.png';
import { InfiniteGrid } from './InfiniteGrid';
import { ThreeJSTest } from './ThreeJSTest';
import { TrackingHeadshot } from './TrackingHeadshot';
import Maze from "../pages/Maze"
import { Send, Loader2 } from 'lucide-react';

const LAYOUT_CONFIGS = {
  "bio-block": {
    mobileExpanded: { i: "bio-block", x: 0, y: 0, w: 3, h: 3, static: true },
    desktopExpanded: { i: "bio-block", x: 1, y: 0, w: 2, h: 4, static: true },
    mobileClosed: { i: "bio-block", x: 0, y: 0, w: 3, h: 1.3, static: true },
    desktopClosed: { i: "bio-block", x: 0, y: 0, w: 3, h: 1.33, static: true },
  },
  "music-block": {
    mobileExpanded: { i: "music-block", x: 0, y: 2, w: 3, h: 4 },
    desktopExpanded: { i: "music-block", x: 1, y: 1, w: 2, h: 4 },
    mobileClosed: { i: "music-block", x: 0, y: 2, w: 3, h: 1.8 },
    desktopClosed: { i: "music-block", x: 0, y: 0, w: 1, h: 1.4 },
  },
  "mbari-block": {
    url: "https://mbari.club",
    mobileExpanded: { i: "mbari-block", x: 0, y: 3, w: 3, h: 4 },
    desktopExpanded: { i: "mbari-block", x: 1, y: 1, w: 2, h: 4 },
    mobileClosed: { i: "mbari-block", x: 0, y: 3, w: 1.5, h: 1.3 },
    desktopClosed: { i: "mbari-block", x: 1, y: 0, w: 1, h: 1.4 },
  },
  "maze-block": {
    mobileExpanded: { i: "maze-block", x: 0, y: 4, w: 3, h: 4.3 },
    desktopExpanded: { i: "maze-block", x: 1, y: 1, w: 2, h: 4 },
    mobileClosed: { i: "maze-block", x: 0, y: 4, w: 1.5, h: 1.3 },
    desktopClosed: { i: "maze-block", x: 0, y: 1, w: 1, h: 1.1 },
  },
  "artwork-block": {
    mobileExpanded: { i: "artwork-block", x: 0, y: 6, w: 3, h: 4 },
    desktopExpanded: { i: "artwork-block", x: 1, y: 0, w: 2, h: 4 },
    mobileClosed: { i: "artwork-block", x: 0, y: 6, w: 1.5, h: 1.3 },
    desktopClosed: { i: "artwork-block", x: 1, y: 1, w: 1, h: 1.1 },
  }
};

function generateLayout(expandedBlocks: Record<string, boolean>) {
  const blocks = Object.keys(LAYOUT_CONFIGS);

  return {
    md: blocks.map(blockId => {
      const config = LAYOUT_CONFIGS[blockId];
      return expandedBlocks[blockId] ? config.desktopExpanded : config.desktopClosed;
    }),
    sm: blocks.map(blockId => {
      const config = LAYOUT_CONFIGS[blockId];
      return expandedBlocks[blockId] ? config.mobileExpanded : config.mobileClosed;
    })
  };
}

export const HeroSection = () => {
  const fullText = "Engineer, Artist and Designer";
  const { width, containerRef, mounted } = useContainerWidth();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 150)}px`;
    }
  }, []);

  const handleSubmit = async () => {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/chat", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Origin-Verify': 'Y1vZVTuDwPyk4WI1Z+ibrHmJmik7D8gjhohPrOxB608=' },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!res.ok) throw new Error('Request failed');

      const data = await res.json();
      setResponse(data.response ?? data.message ?? JSON.stringify(data));
    } catch {
      setResponse("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const [expandedBlock, setExpandedBlock] = useState<string | null>("bio-block");
  const [expandedBlocks, setExpandedBlocks] = useState({
    // "bio-block": true,
    "pic-block": true,
    "music-block": false,
    "mbari-block": false,
    "maze-block": false,
    "artwork-block": false
  });

  const layout = useMemo(() => generateLayout(expandedBlocks), [expandedBlocks]);

  const handleToggle = (blockId: string) => {
    setExpandedBlocks(prev => ({
      ...prev,
      [expandedBlock as string]: false,
      [blockId]: !prev[blockId]
    }));
    setExpandedBlock(blockId);
    setTimeout(() => {
      document.getElementById(blockId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 250);
  };

  useEffect(() => {
    let scrollTimer;
    const body = document.body;
    const clickElements = document.querySelectorAll('a, button');
    // Function to disable clicks
    function disableClicks() {
      // You can add the class to the entire body, or specific containers/elements
      body.classList.add('disable-clicks');
    }

    // Function to enable clicks
    function enableClicks() {
      body.classList.remove('disable-clicks');
    }

    // Listen for scroll events
    window.addEventListener('scroll', function () {
      // Clear the previous timer to avoid re-enabling clicks too soon
      clearTimeout(scrollTimer);

      // Disable clicks immediately on scroll start
      disableClicks();

      // Set a new timer to re-enable clicks after scrolling has likely finished (e.g., 250ms)
      scrollTimer = setTimeout(function () {
        enableClicks();
      }, 250); // Adjust delay as needed
    });
  }, []);

  return (
    <main className="hero-background flex flex-grow flex-col justify-center items-center lg:px-6 pt-20 pb-4 w-full">
      <section id="bio-section" className="flex flex-col lg:w-web-app w-full">
        <div className="flex-col h-fit w-full justify-center items-center">
          <div className="flex justify-start justify-center items-center rounded-full">
            <img
              src={profileImage}
              alt="Profile"
              width={100}
              height={100}
              className="width-[100px] aspect-square object-cover"
            />
          </div>
          <div className="flex justify-between items-center mt-6 w-[100px] mx-auto">
            {/* <a href="https://www.instagram.com/deaditupari/?hl=enhttps%3A%2F%2Fwww.instagram.com%2Fdeaditupari%2F%3Fhl%3Den" target="_blank" rel="noopener noreferrer" className=" w-6">
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                className="opacity-80 aspect-square"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="21"
                  height="21"
                  rx="3.82"
                  stroke="white"
                  strokeWidth="1.91"
                  fill="none"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="4.77"
                  stroke="white"
                  strokeWidth="1.91"
                  fill="none"
                />

                <circle
                  cx="18.2"
                  cy="5.8"
                  r="1.43"
                  fill="white"
                />
              </svg>
            </a> */}
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/arinze-u-a704595a/" target="_blank" rel="noopener noreferrer" className="w-6">
              <svg
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="opacity-80 aspect-square"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M3 1a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V3a2 2 0 00-2-2H3zm1.102 4.297a1.195 1.195 0 100-2.39 1.195 1.195 0 000 2.39zm1 7.516V6.234h-2v6.579h2zM6.43 6.234h2v.881c.295-.462.943-1.084 2.148-1.084 1.438 0 2.219.953 2.219 2.766 0 .087.008.484.008.484v3.531h-2v-3.53c0-.485-.102-1.438-1.18-1.438-1.079 0-1.17 1.198-1.195 1.982v2.986h-2V6.234z"
                  width="200px"
                  height="200px"
                />
              </svg>
            </a>
            <a href="https://www.instagram.com/deaditupari/?hl=enhttps%3A%2F%2Fwww.instagram.com%2Fdeaditupari%2F%3Fhl%3Den" target="_blank" rel="noopener noreferrer" className="w-6">
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-80 aspect-square"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="2.86"
                  stroke="currentColor"
                  strokeWidth="1.91"
                  fill="none"
                />
                <path
                  d="M14.86 8.18v6a1.67 1.67 0 0 0 1.67 1.67h0a1.64 1.64 0 0 0 1.48-.9 6.65 6.65 0 0 0 .63-3.67 6.69 6.69 0 1 0-4.23 7"
                  stroke="currentColor"
                  strokeWidth="1.91"
                  fill="none"
                />
                <rect
                  x="1.5"
                  y="1.5"
                  width="21"
                  height="21"
                  rx="3.82"
                  stroke="currentColor"
                  strokeWidth="1.91"
                  fill="none"
                />
              </svg>
            </a>
          </div>
          <p className="flex text-lg lg:text-2xl leading-relaxed block opacity-0 animate-fade-in-up stagger-3 w-full justify-center items-center mt-4">
            {fullText}
          </p>
          {/* <p className="flex justify-center items-center text-white text-sm font-bold p-6 font-light text-center md:w-2/3 mx-auto">
            Hey I'm Ari. I'm an engineer, artist and designer.
            Im always looking for new challenges and find that the best way to learn is to build things.
            This site is a collection of some of those things.
          </p> */}
        </div>
        <div className="relative w-full px-4 mx-auto mt-6">
          <div className="flex items-end w-full border border-white/20 rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-200 focus-within:border-white/40 focus-within:bg-white/[0.08]">
            <textarea
              ref={textareaRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder=" Hey I'm Ari. I'm an engineer, artist and designer.
            Im always looking for new challenges and find that the best way to learn is to build things.
            This site is a collection of some of those things. Ask me anything..."
              rows={1}
              className="flex-1 mr-8 scrollbar-hide bg-transparent text-white placeholder-white/40 text-sm px-4 py-3 resize-none outline-none max-h-[150px] scrollbar-none lg:min-h-[120px] min-h-[140px]"
            />
            <div className="relative">
              <button
                onClick={handleSubmit}
                disabled={!query.trim() || isLoading}
                aria-label="Send message"
                className="flex absolute items-center justify-center h-10 w-10 m-1 rounded-xl bottom-2 right-2 bg-white/10 text-white transition-all duration-200 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/10"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {response && (
            <div className="mt-3 p-4 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm">
              <p className="text-white text-sm font-light whitespace-pre-wrap">{response}</p>
            </div>
          )}
        </div>
      </section>

      <section ref={containerRef} id="projects-section" className="grid w-full h-full lg:w-web-app">
        {mounted && (
          <Responsive
            width={width}
            layouts={layout}
            breakpoints={{ sm: 640, md: 768, lg: 1024, xl: 1280 }}
            cols={{ lg: 2, md: 2, sm: 1, xl: 2 }}
            margin={[20, 10]}
            dragConfig={{ enabled: false }}
          >
            {/* <div id="bio-block" key="bio-block" className="relative border-white/20">
              <ProjectCard
                label="view Ari's bio"
                isExpanded={expandedBlocks["bio-block"]}
                onToggle={() => handleToggle("bio-block")}
                preview={
                  <div className="flex h-full w-full">
                    <div className="flex justify-start h-[100px]">
                      <img
                        src={profileImage}
                        alt="Profile"
                        width={100}
                        height={100}
                        className="object-cover"
                      />
                    </div>
                    <p className="flex ml-8 text-lg lg:text-2xl leading-relaxed block opacity-0 animate-fade-in-up stagger-3">
                      {fullText}
                    </p>
                  </div>
                }
                hideBorder={true}
              >

                <div className="self-center w-full h-full border border-solid border-white/20 overflow-hidden">
                  <Button onClick={() => handleToggle("bio-block")} variant="default" className='absolute z-30 top-4 right-[20px] rounded-none border solid border-white bg-transparent hover:bg-transparent hover:scale-105 transition-all duration-300 rounded-full p-2 aspect-square'>
                    <svg viewBox="-0.5 0 25 25" stroke="#FFFFFF" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                      <g id="SVGRepo_iconCarrier">
                        <path d="M3 21.32L21 3.32001" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M3 3.32001L21 21.32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </g>
                    </svg>
                  </Button>
                  <TrackingHeadshot />
                  <div className="absolute flex-col top-0 left-0 w-full h-full bg-black/50 z-20 p-14">
                    <div className="w-full h-2/3 border border-solid border-white/20">
                      <p className="text-white text-sm md:text-2xl font-bold p-6 md:p-10 font-light">
                        Hey I'm Ari. I'm an engineer, artist and designer.
                        Im always looking for new challenges and find that the best way to learn is to build things.
                        This site is a collection of some of those things.
                      </p>
                    </div>
                    <div className="flex w-full h-full">
                      <div aria-label="Instagram" className="flex w-full h-1/3 border border-solid border-white/20 justify-center items-center">
                        <a href="https://www.instagram.com/deaditupari/?hl=enhttps%3A%2F%2Fwww.instagram.com%2Fdeaditupari%2F%3Fhl%3Den" target="_blank" rel="noopener noreferrer" className=" w-[25%]">
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            className="opacity-80 aspect-square"
                          >
                            <rect
                              x="1.5"
                              y="1.5"
                              width="21"
                              height="21"
                              rx="3.82"
                              stroke="white"
                              strokeWidth="1.91"
                              fill="none"
                            />

                            <circle
                              cx="12"
                              cy="12"
                              r="4.77"
                              stroke="white"
                              strokeWidth="1.91"
                              fill="none"
                            />

                            <circle
                              cx="18.2"
                              cy="5.8"
                              r="1.43"
                              fill="white"
                            />
                          </svg>
                        </a>
                      </div>
                      <div className="flex w-full h-1/3 border border-solid border-white/20 justify-center items-center">
                        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/arinze-u-a704595a/" target="_blank" rel="noopener noreferrer" className=" w-[25%]">
                          <svg
                            viewBox="0 0 16 16"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            className="opacity-80 aspect-square"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M3 1a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V3a2 2 0 00-2-2H3zm1.102 4.297a1.195 1.195 0 100-2.39 1.195 1.195 0 000 2.39zm1 7.516V6.234h-2v6.579h2zM6.43 6.234h2v.881c.295-.462.943-1.084 2.148-1.084 1.438 0 2.219.953 2.219 2.766 0 .087.008.484.008.484v3.531h-2v-3.53c0-.485-.102-1.438-1.18-1.438-1.079 0-1.17 1.198-1.195 1.982v2.986h-2V6.234z"
                              width="200px"
                              height="200px"
                            />
                          </svg>
                        </a>
                      </div>
                      <div className="w-full h-1/3 md:h-1/3 border border-solid border-white/20 flex justify-center items-center">
                        <a href="https://www.instagram.com/deaditupari/?hl=enhttps%3A%2F%2Fwww.instagram.com%2Fdeaditupari%2F%3Fhl%3Den" target="_blank" rel="noopener noreferrer" className="w-[25%]">
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            className="opacity-80 aspect-square"
                            fill="none"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="2.86"
                              stroke="currentColor"
                              strokeWidth="1.91"
                              fill="none"
                            />
                            <path
                              d="M14.86 8.18v6a1.67 1.67 0 0 0 1.67 1.67h0a1.64 1.64 0 0 0 1.48-.9 6.65 6.65 0 0 0 .63-3.67 6.69 6.69 0 1 0-4.23 7"
                              stroke="currentColor"
                              strokeWidth="1.91"
                              fill="none"
                            />
                            <rect
                              x="1.5"
                              y="1.5"
                              width="21"
                              height="21"
                              rx="3.82"
                              stroke="currentColor"
                              strokeWidth="1.91"
                              fill="none"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ProjectCard>
            </div> */}

            <div className="relative" id="music-block" key="music-block">
              <ProjectCard
                label="View Music Aggregation project"
                isExpanded={expandedBlocks["music-block"]}
                onToggle={() => handleToggle("music-block")}
                preview={
                  <div className="self-center w-full p-6 border border-white/20 rounded-tr-lg rounded-bl-lg h-full">
                    {/* <div key="pic-block" id="video-container" className="relative">
                          <div className="h-full w-[90%] rounded-full overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <LiquidMetal
                              width={"100%"}
                              height={"100%"}
                              colorBack="#ffffff00"
                              colorTint="#ffffff"
                              shape="circle"
                              repetition={2}
                              softness={0.1}
                              shiftRed={0.3}
                              shiftBlue={0.3}
                              distortion={0.07}
                              contour={0.4}
                              angle={70}
                              speed={1}
                              scale={1.2}
                              fit="cover"
                            />
                          </div>
                          <div className="absolute h-full w-full bg-gray-500/10 backdrop-blur-sm backdrop-saturate-150 p-8 rounded-full aspect-square border border-white/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 " />
                          <TrackingHeadshot />
                        </div> */}
                    <div className="h-full w-[90%] rounded-full overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative">
                      <span className="bbh-bartle-regular text-[40px] md:text-4xl">
                        <>Ear<br />for<br />it</>
                      </span>
                    </div>
                    <div className="flex mt-2 font-light">
                      <span>A music aggregation app</span>
                    </div>
                    <div className="flex">
                      {['AWS', 'CI/CD', 'REST', 'Next.js'].map((tag) => (
                        <span key={tag} className="mr-4 text-accent text-xs opacity-50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                }
              >
                <div className='bg-black h-full'>
                  <div className="bm-pl relative h-[15%] md:h-[25%]">
                    <div className="scale-[.7] md:scale-[1] absolute top-0 left-0">
                      <div className="bm-pl__blob bm-pl__blob--rb"></div>
                      <div className="bm-pl__blob bm-pl__blob--r"></div>
                      <div className="bm-pl__blob bm-pl__blob--g"></div>
                      <div className="bm-pl__blob bm-pl__blob--b"></div>
                    </div>
                    <Button onClick={() => handleToggle("music-block")} variant="default" className='absolute bottom-10 right-[160px] rounded-none border solid border-white bg-transparent hover:bg-transparent hover:scale-105 transition-all duration-300 rounded-full p-2 aspect-square'>
                      <svg viewBox="-0.5 0 25 25" stroke="#FFFFFF" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                        <g id="SVGRepo_iconCarrier">
                          <path d="M3 21.32L21 3.32001" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M3 3.32001L21 21.32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </g>
                      </svg>
                    </Button>
                    <Button asChild variant="default" className='absolute bottom-10 right-5 rounded-none border solid border-white bg-transparent text-white rounded-sm hover:bg-transparent hover:scale-105 transition-all duration-300'>
                      <a href="https://earforit.com" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    <h1 className='absolute text-[30px] bbh-bartle-regular bottom-[-12px] right-0 text-white'>Earforit</h1>
                  </div>
                  <div className='flex flex-col md:flex-row h-[85%] md:h-[75%] w-full bg-white p-6 md:justify-between overflow-x-scroll snap-x snap-mandatory'>
                    <video playsInline src={window.innerWidth < 768 ? earForitPresentMobile : earForitPresent} autoPlay loop muted className='flex-none md:w-[50%] md:h-full rounded-xl snap-center bg-red-500 w-full object-cover' />
                    <div className='flex-none w-full md:w-[50%] flex flex-col justify-center snap-start px-6 mt-8 md:mt-0'>
                      <h3 className='text-black text-xl font-bold'>ROLE</h3>
                      <p className='text-black text-xs opacity-70'>Creator</p>
                      <h3 className='text-black text-xl font-bold mt-4'>PROJECT</h3>
                      <p className='text-black text-xs opacity-70'>Ear For It is a music sharing app built to explore how design and cloud infrastructure shape user experience. It lets people share and discover playlists while I used the project to experiment with AWS and scalable backend systems, treating music as both interface and data.</p>
                    </div>
                  </div>
                </div>
              </ProjectCard>
            </div>

            <div id="mbari-block" key="mbari-block">
              <ProjectCard
                label="View Mbari Club project"
                isExpanded={expandedBlocks["mbari-block"]}
                onToggle={() => handleToggle("mbari-block")}
                preview={
                  <div className="flex flex-col justify-between w-full p-6 border border-white/20 rounded-tr-lg rounded-bl-lg h-full ">
                    <span className="tan-egret text-[60px] md:text-5xl my-auto">MBARI CLUB</span>
                    <div>
                      <span className="flex mt-2 font-light">African Diaspora inspired fashion</span>
                      <div className="flex">
                        {['Shopify Liquid', 'React', 'AWS'].map((tag) => (
                          <span key={tag} className="mr-4 text-accent text-xs opacity-50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                }
              >
                <Mbari />
                <div className='flex flex-col bg-yellow-500 h-full'>
                  <div className='flex relative items-center w-full h-[15%] md:h-[25%] pb-4'>
                    <div className='flex flex-row w-full px-5 self-end'>
                      <Button onClick={() => handleToggle("mbari-block")} variant="default" className='rounded-none border solid border-black bg-transparent text-black rounded-sm hover:bg-transparent hover:scale-105 transition-all duration-300 rounded-full p-2 mr-4 aspect-square'>
                        <svg viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                          <g id="SVGRepo_iconCarrier">
                            <path d="M3 21.32L21 3.32001" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                            <path d="M3 3.32001L21 21.32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </g>
                        </svg>
                      </Button>
                      <Button asChild variant="default" className='rounded-none border solid border-black bg-transparent text-black rounded-sm hover:bg-transparent hover:scale-105 transition-all duration-300 bg-yellow-500 z-10'>
                        <a href="https://mbari.club" target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                    <img src={mbariText} alt="MBARI.CLUB" width={window.innerWidth < 768 ? 300 : 504} className='absolute right-[-40px] top-[-7px] md:top-[-10px] md:right-[-80px]' />
                  </div>
                </div>
              </ProjectCard>
            </div>

            <div id="maze-block" key="maze-block">
              <ProjectCard
                label="View Maze project"
                isExpanded={expandedBlocks["maze-block"]}
                onToggle={() => handleToggle("maze-block")}
                preview={
                  <div className="flex flex-col justify-between p-6 border border-white/20 rounded-tr-lg rounded-bl-lg h-full">
                    <span className="text-[60px] md:text-6xl tiny5-regular my-auto">MAZE</span>
                    <div>
                      <span className="flex mt-2 font-light">Using AI to navigate a maze</span>
                      <div className="flex">
                        {['Javascript', 'Machine Learning'].map((tag) => (
                          <span key={tag} className="mr-4 text-accent text-xs opacity-50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                }
              >
                <div className="self-center w-full p-6 border border-white/20 rounded-lg h-full">
                  <Maze />
                </div>
              </ProjectCard>
            </div>

            <div key="artwork-block" id="artwork-block">
              <ProjectCard
                label="View my Artwork"
                isExpanded={expandedBlocks["artwork-block"]}
                onToggle={() => handleToggle("artwork-block")}
                preview={
                  <div className="flex flex-col justify-between w-full p-6 border border-white/20 rounded-tr-lg rounded-bl-lg h-full">
                    <span className="ballet-regular text-[60px] md:text-5xl my-auto font-bold">Art</span>
                    <div>
                      <span className="flex mt-2 font-light">My Artwork</span>
                      <div className="flex">
                        {['Three.js', 'Oil', 'Resin', 'Acrylic'].map((tag) => (
                          <span key={tag} className="mr-4 text-accent text-xs opacity-50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                }
              >
                {/* <Artworks handleToggle={() => handleToggle("artwork-block")} /> */}
                <div
                  className="relative w-full h-[600px] md:w-[500px] md:h-[600px] border border-white/20 rounded-lg overflow-hidden"
                  style={{
                    backgroundImage: 'linear-gradient(#fff3 1px, transparent 1px), linear-gradient(to right, #fff3 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                >

                  <Button onClick={() => handleToggle("artwork-block")} variant="default" className='absolute z-20 top-4 right-[20px] rounded-none border solid border-white bg-transparent hover:bg-transparent hover:scale-105 transition-all duration-300 rounded-full p-2 aspect-square'>
                    <svg viewBox="-0.5 0 25 25" stroke="#FFFFFF" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                      <g id="SVGRepo_iconCarrier">
                        <path d="M3 21.32L21 3.32001" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M3 3.32001L21 21.32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                      </g>
                    </svg>
                  </Button>
                  <InfiniteGrid />
                  {/* <ThreeJSTest /> */}
                  <div className="absolute flex top-0 left-0 w-full h-full flex-row justify-center items-center font-light z-0">
                    <p className="text-white w-[50%]">A WebGL generated infinite grid leveraging your GPU to render smooth animations.</p>
                  </div>
                </div>
              </ProjectCard>
            </div>
          </Responsive>
        )}
      </section>
    </main>
  );
};
