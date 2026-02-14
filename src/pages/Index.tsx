import { HeroSection } from '@/components/HeroSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background w-full">
      {/* <ThemeToggle /> */}
      <HeroSection />
      {/* <ProjectsSection /> */}
    </div>
  );
};

export default Index;
