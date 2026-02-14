import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExternalLink  } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';

export function CardWrapper({ children, url, className }: { children: React.ReactNode, url: string, className: string }) {

  return (
    <div className={className + "h-full"}>
      {children}
      {url && <Button asChild variant="default" className='absolute bottom-0 left-0'>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="h-4 w-4" />
        </a>
      </Button>
      }
    </div>
  );
}