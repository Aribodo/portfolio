import { useEffect, useRef } from 'react';

interface ProjectCardProps {
  hideBorder?: boolean;
  label: string;
  isExpanded?: boolean;
  onToggle?: () => void;
  preview: React.ReactNode;
  children?: React.ReactNode;
}

export const ProjectCard = ({ isExpanded, onToggle, preview, children, label, hideBorder }: ProjectCardProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawCorners = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0) {
        requestAnimationFrame(drawCorners);
        return;
      }

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;

      const inset = 1;
      const cornerLength = 8;

      ctx.beginPath();
      ctx.moveTo(inset, inset);
      ctx.lineTo(inset + cornerLength, inset);
      ctx.moveTo(inset, inset);
      ctx.lineTo(inset, inset + cornerLength);

      // ctx.moveTo(inset, h - inset);
      // ctx.lineTo(inset, h - inset - cornerLength);
      // ctx.moveTo(inset, h - inset);
      // ctx.lineTo(inset + cornerLength, h - inset);

      ctx.moveTo(w - inset, h - inset);
      ctx.lineTo(w - inset, h - inset - cornerLength);
      ctx.moveTo(w - inset, h - inset);
      ctx.lineTo(w - inset - cornerLength, h - inset);

      ctx.stroke();
    };

    const timeoutId = setTimeout(drawCorners, 200);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    onToggle?.();
  };

  return (
    <div
      className={`relative flex w-full h-full`}
    >
      {/* {!hideBorder && (
        <canvas
        ref={canvasRef}
        className={`w-full h-full z-10 opacity-0 hover:opacity-100 focus:opacity-100  ${isExpanded ? 'hidden' : ''} `}
      />
      )} */}

      {/* {!isExpanded && (
        <svg
          className="absolute right-[-5px] top-[-5px] z-10"
          viewBox="0 0 24 24"
          fill="none"
          width="30"
          height="30"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="SVGRepo_iconCarrier">
            <g id="Arrow / Expand">
              <circle cx="12" cy="12" r="1.5" fill="#73808C" />
              <path
                id="Vector"
                d="M10 19H5V14M14 5H19V10"
                stroke="#73808C"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>
      )} */}

      {!isExpanded ? (
        <button
          onClick={handleClick}
          aria-label={label}
          onTouchStart={handleClick}
          className={`absolute w-full h-full bg-transparent ${isExpanded ? 'hover:cursor-default' : 'hover:cursor-pointer hover:scale-105 focus:scale-105 focus:outline-white'} transition-all duration-300`}
        >
          <canvas
            ref={canvasRef}
            className={`w-full absolute h-full z-10 opacity-0 hover:opacity-100 focus:opacity-100  ${isExpanded ? 'hidden' : ''} `}
          />
          {preview}
        </button>
      ) : (
        <article className="relative w-full h-full overflow-hidden">
          {children}
        </article>
      )}
    </div>
  );
};
