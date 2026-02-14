import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import headShot from '@/assets/ari.mp4';
import { useEffect } from 'react';
const FPS = 60;
let Y_STEPS = 25;
let X_STEPS = 25;
let lastFrameTime = 0;

export function TrackingHeadshot() {
  let videoContainer: HTMLDivElement;
  let video: HTMLVideoElement;

  function handlePointerMove(e: MouseEvent) {
    console.log("here!")
    video.autoplay = false;
    video.loop = false;
    // Throttle to match video FPS for smoother playback
    const now = performance.now();
    if (now - lastFrameTime < 1000 / FPS) {
      return;
    }
    lastFrameTime = now;

    // Calculate container center position
    const containerRect = videoContainer.getBoundingClientRect();
    const containerCenterX = containerRect.left + containerRect.width / 2;
    const containerCenterY = containerRect.top + containerRect.height / 2;

    // Calculate direction from container center to mouse
    const containerDeltaX = e.clientX - containerCenterX;
    const containerDeltaY = e.clientY - containerCenterY;

    // Normalize based on container dimensions
    const maxDistanceX = containerRect.width / 2;
    const maxDistanceY = containerRect.height / 2;
    const containerNormalizedX = Math.max(-1, Math.min(1, containerDeltaX / maxDistanceX));
    const containerNormalizedY = Math.max(-1, Math.min(1, containerDeltaY / maxDistanceY));
    // console.log("current-X - ", e.clientX, "current-Y - ", e.clientY);
    // console.log("containerDeltaX - ", containerDeltaX, "containerDeltaY - ", containerDeltaY);
    // Map to indices
    const videoXIndex = Math.round(((containerNormalizedX + 1) / 2) * (X_STEPS - 1));
    const videoYIndex = Math.round(((containerNormalizedY + 1) / 2) * (Y_STEPS - 1));

    // Calculate frame index (row-major order: y * width + x)
    const frameIndex = videoYIndex * X_STEPS + videoXIndex;

    // Calculate time for this frame based on FPS
    const frameTime = frameIndex / FPS;

    // Update video currentTime if it's loaded
    if (video && video.readyState >= 2) { // HAVE_CURRENT_DATA or better
      video.currentTime = frameTime;
    }
  }

  useEffect(() => {
    videoContainer = document.getElementById('video-container') as HTMLDivElement;
    video = document.getElementById('video-player') as HTMLVideoElement;

    document.addEventListener('mousemove', handlePointerMove);
    return () => {
      document.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div className="relative w-full h-full rounded-lg" id="video-container">
      <div className="absolute h-full w-full bg-gray-500/10 backdrop-blur-md z-10 left-0 top-0 rounded-lg" />
      <video playsInline src={headShot} id="video-player" muted className=" w-full h-full object-cover absolute top-0 left-0" />
    </div>
  );
}