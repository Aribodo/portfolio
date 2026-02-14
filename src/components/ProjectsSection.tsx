import { useEffect, useRef, useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { ArtCarousel } from './ArtCarousel';
import art1 from '@/assets/bright-side.png';
import art2 from '@/assets/adamah.png';
import art3 from '@/assets/detroitRed.jpg';
import art4 from '@/assets/god.png';
import art5 from '@/assets/luther.png';
import art6 from '@/assets/sweet-tay.png';
import art7 from '@/assets/story.png';

const artworks = [
  {
    id: 1,
    image: art1,
    // title: "Art 1",
    // description: "Art 1 description"
  },
  {
    id: 2,
    image: art2,
    // title: "Art 2",
    // description: "Art 2 description"
  },
  {
    id: 3,
    image: art3,
    // title: "Art 3",
    // description: "Art 3 description"
  },
  {
    id: 4,
    image: art4,
    // title: "Art 4",
    // description: "Art 4 description"
  },
  {
    id: 5,
    image: art5,
    // title: "Art 5",
    // description: "Art 5 description"
  },
  {
    id: 6,
    image: art6,
    // title: "Art 6",
    // description: "Art 6 description"
  },
  {
    id: 7,
    image: art7,
    // title: "Art 7",
    // description: "Art 7 description"
  }
];

const projects = [
  {
    title: "Music & Playlist Sharing Platform",
    description: "Earforit a project the leverages several music and media API's to give realtime information on the latest music.",
    url: "https://earforit.com",
    // github: "https://github.com/username/task-dashboard",
    tags: ["AWS", "TypeScript", "NextJS", "Rest API", "CI/CD", "Tailwind"]
  },
  {
    title: "Machine Learning Maze",
    description: "A simple maze game built with React. The agent uses the Q-learning algorithm to navigate the maze. The more episodes the agent runs, the better it gets at navigating the maze.",
    url: "/maze",
    // github: "https://github.com/username/ecommerce-platform",
    tags: ["Javascript", "Machine Learning"]
  },
  {
    title: "Art",
    description: "Some of my favorite paintings",
    component: <ArtCarousel artworks={artworks} />,
    // github: "https://github.com/username/analytics-dashboard",
    tags: []
  },
  // {
  //   title: "Social Media App",
  //   description: "Modern social platform with posts, messaging, and community features built for engagement.",
  //   url: "https://shopify.com",
  //   tags: ["React Native", "Firebase", "Redux", "Mobile"]
  // }
];

export const ProjectsSection = () => {
  const [visibleProjects, setVisibleProjects] = useState<boolean[]>([]);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = projectRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleProjects(prev => {
              const newVisible = [...prev];
              newVisible[index] = true;
              return newVisible;
            });
          }
        },
        { threshold: 0.1, rootMargin: '50px' }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Things
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The best way to learn is by doing things. Here are some of my things.
          </p>
        </div>
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.title}
              ref={(el) => (projectRefs.current[index] = el)}
              className={`opacity-0 transform translate-y-8 transition-all duration-800 ease-out ${
                visibleProjects[index] ? 'opacity-100 translate-y-0' : ''
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};