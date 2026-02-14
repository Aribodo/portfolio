import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArtPiece } from "./ArtCarousel";

interface ArtModalProps {
  art: ArtPiece | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ArtModal = ({ art, isOpen, onClose }: ArtModalProps) => {
    console.log("Art - ", art);
  if (!art) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 bg-background/50 backdrop-blur-sm hover:bg-background/80"
          >
            <X className="h-5 w-5" />
          </Button>
          
          <DialogHeader className="sr-only">
            <DialogTitle>{art.title}</DialogTitle>
          </DialogHeader>

          <div className="w-full">
            <img
              src={art.image}
              alt={art.title}
              className="w-full h-auto object-contain max-h-[70vh]"
            />
          </div>

          {art.description && art.title && <div className="p-8 space-y-4">
            <h3 className="text-3xl font-bold text-foreground">{art.title}</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {art.description}
            </p>
          </div>
          }
        </div>
      </DialogContent>
    </Dialog>
  );
};