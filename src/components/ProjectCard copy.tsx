import { useState } from 'react';
import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/shadcn-io/spinner';

interface ProjectCardProps {
  title: string;
  description: string;
  url: string;
  github?: string;
  tags: string[];
}

export const ProjectCard = ({ title, description, url, github, tags, component }: ProjectCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  console.log("Component - ", component);
  return (
    <>
      <div className="card-glow rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
            </div>
            <p className="text-muted-foreground mb-4">{description}</p>
          </div>
          {url &&
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(true)}
            className="hover:bg-primary hover:text-primary-foreground"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
          }
        </div>
        {
          tags.length > 0 &&
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/30"
              >
                {tag}
              </span>
            ))}
          </div>
        }
        {
          component ?
            <div className="">
              {component}
            </div>
          :
            <div className="flex iframe-container rounded-xl overflow-hidden border border-border justify-center items-center">
              {isLoading && (
                <div className="flex absolute justify-center items-center w-full h-[400px] bg-background">
                  <Spinner variant={"bars"}/>
                </div>
              )}
              <iframe
                src={url}
                className="w-full h-[400px] bg-background"
                title={`${title} preview`}
                onLoad={() => setIsLoading(false)}
                loading="lazy"
              />
            </div>
        }


        {/* Action buttons */}
        <div className="flex gap-3 pt-4">
         {url && <Button asChild variant="default">
            <a href={url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </a>
          </Button>
          }
          {github && (
            <Button asChild variant="outline">
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                Code
              </a>
            </Button>
          )}
        </div>
      </div>

      {/* Expanded Modal */}
      <Dialog open={isExpanded} onOpenChange={setIsExpanded}>
        <DialogContent className="max-w-6xl w-full h-[90vh] justify-between">
          <DialogHeader className="p-6 pb-0 h-[20vh]">
            <DialogTitle className="flex flex-col md:flex-row items-center justify-between">
              <span className="text-2xl font-bold">{title}</span>
              <div className="flex gap-2 mt-4 md:mt-0">
                <Button asChild variant="outline" size="sm">
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open
                  </a>
                </Button>
                {github && (
                  <Button asChild variant="outline" size="sm">
                    <a href={github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                )}
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 p-6 pt-0 h-[65vh] self-end">
            <iframe
              src={url}
              className="w-full h-full rounded-xl border border-border bg-background p-8"
              title={`${title} full view`}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};