import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { ArtModal } from './ArtModal';
import { ArtPiece } from './ArtCarousel';
import { Spinner } from "@/components/ui/spinner"

import adamah from '@/assets/adamah.png';
import detroitRed from '@/assets/detroitRed.jpg';
import god from '@/assets/god.png';
import luther from '@/assets/luther.png';
import sweetTay from '@/assets/sweet-tay.png';
import story from '@/assets/story.png';
import brightSide from '@/assets/bright-side.png';
import kem from '@/assets/kem.jpg';
import rest from '@/assets/rest.jpg';
import art1 from '@/assets/art-1.jpg';
import art2 from '@/assets/art-2.jpg';
import art3 from '@/assets/art-3.jpg';
import art4 from '@/assets/art-4.jpg';
import art5 from '@/assets/art-5.jpg';
import art6 from '@/assets/art-6.jpg';
import art7 from '@/assets/art-7.jpg';
import art8 from '@/assets/art-8.jpg';
import art9 from '@/assets/art-9.jpg';
import art10 from '@/assets/art-10.jpg';
import art11 from '@/assets/art-11.jpg';
import art12 from '@/assets/art-12.jpg';
import art13 from '@/assets/art-13.jpg';
import art14 from '@/assets/art-14.jpg';
import art15 from '@/assets/art-15.jpg';
import art16 from '@/assets/art-16.jpg';
import art17 from '@/assets/art-17.jpg';
import art18 from '@/assets/art-18.jpg';
import art19 from '@/assets/art-19.jpg';
import art20 from '@/assets/art-20.jpg';
import art21 from '@/assets/art-21.jpg';
import art22 from '@/assets/art-22.jpg';
import art23 from '@/assets/art-23.jpg';
import art24 from '@/assets/art-24.jpg';
import art25 from '@/assets/art-25.jpg';
import art26 from '@/assets/art-26.jpg';
import art27 from '@/assets/art-27.jpg';


const artworks: ArtPiece[] = [
  { id: 1, image: adamah, title: 'Adamah', description: '' },
  { id: 2, image: detroitRed, title: 'Detroit Red', description: '' },
  { id: 3, image: god, title: 'God', description: '' },
  { id: 4, image: luther, title: 'Luther', description: '' },
  { id: 5, image: sweetTay, title: 'Sweet Tay', description: '' },
  { id: 6, image: story, title: 'Story', description: '' },
  { id: 7, image: brightSide, title: 'Bright Side', description: '' },
  { id: 8, image: kem, title: 'Kem', description: '' },
  { id: 9, image: rest, title: 'Rest', description: '' },
  { id: 10, image: art1, title: 'Art 1', description: '' },
  { id: 11, image: art2, title: 'Art 2', description: '' },
  { id: 12, image: art3, title: 'Art 3', description: '' },
  { id: 13, image: art4, title: 'Art 4', description: '' },
  { id: 14, image: art5, title: 'Art 5', description: '' },
  { id: 15, image: art6, title: 'Art 6', description: '' },
  { id: 16, image: art7, title: 'Art 7', description: '' },
  { id: 17, image: art8, title: 'Art 8', description: '' },
  { id: 18, image: art9, title: 'Art 9', description: '' },
  { id: 19, image: art10, title: 'Art 10', description: '' },
  { id: 20, image: art11, title: 'Art 11', description: '' },
  { id: 21, image: art12, title: 'Art 12', description: '' },
  { id: 22, image: art13, title: 'Art 13', description: '' },
  { id: 23, image: art14, title: 'Art 14', description: '' },
  { id: 24, image: art15, title: 'Art 15', description: '' },
  { id: 25, image: art16, title: 'Art 16', description: '' },
  { id: 26, image: art17, title: 'Art 17', description: '' },
  { id: 27, image: art18, title: 'Art 18', description: '' },
  { id: 28, image: art19, title: 'Art 19', description: '' },
  { id: 29, image: art20, title: 'Art 20', description: '' },
  { id: 30, image: art21, title: 'Art 21', description: '' },
  { id: 31, image: art22, title: 'Art 22', description: '' },
  { id: 32, image: art23, title: 'Art 23', description: '' },
  { id: 33, image: art24, title: 'Art 24', description: '' },
  { id: 34, image: art25, title: 'Art 25', description: '' },
  { id: 35, image: art26, title: 'Art 26', description: '' },
  { id: 36, image: art27, title: 'Art 27', description: '' },
];

const GRID_SIZE = 6;
const BASE_HEIGHT = 2.7;
const TILE_GAP = 1.2;

interface ImageData {
  texture: THREE.Texture;
  width: number;
  height: number;
  aspect: number;
}

interface TileMesh extends THREE.Mesh {
  userData: {
    artPiece: ArtPiece;
    gridX: number;
    gridY: number;
  };
}

// Load image off main thread using createImageBitmap
const loadImageBitmap = async (src: string): Promise<{ bitmap: ImageBitmap; width: number; height: number }> => {
  const response = await fetch(src);
  const blob = await response.blob();
  
  // Detect mobile
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const MAX_DIMENSION = 256;
  
  // First, get original dimensions
  const tempBitmap = await createImageBitmap(blob);
  const originalWidth = tempBitmap.width;
  const originalHeight = tempBitmap.height;
  tempBitmap.close();
  
  // Calculate resize options based on longest dimension
  const longestDimension = Math.max(originalWidth, originalHeight);
  const options: ImageBitmapOptions = {
    imageOrientation: 'flipY',
    resizeQuality: 'high'
  };
  
  // Only resize if image is larger than max dimension
  if (longestDimension > MAX_DIMENSION) {
    if (originalWidth > originalHeight) {
      options.resizeWidth = MAX_DIMENSION;
      // Height will be calculated automatically to maintain aspect ratio
    } else {
      options.resizeHeight = MAX_DIMENSION;
      // Width will be calculated automatically to maintain aspect ratio
    }
  }
  
  const bitmap = await createImageBitmap(blob, options);
  return { bitmap, width: bitmap.width, height: bitmap.height };
};

export const InfiniteGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const tilesRef = useRef<TileMesh[]>([]);
  const imageDataRef = useRef<ImageData[]>([]);
  const offsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const tileSpacingRef = useRef({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  console.log("RENDERING! ");

  const getHashOnly = (x: number, y: number): number => {
    let hash = x * 374761393 + y * 668265263;
    hash = (hash ^ (hash >> 13)) * 1274126177;
    hash = hash ^ (hash >> 16);
    return Math.abs(hash) % artworks.length;
  };

  const getArtworkIndex = useCallback((x: number, y: number): number => {
   // Combine multiple hash scales to reduce local clustering
   const hash1 = x * 374761393 + y * 668265263;
   const hash2 = (x + 1000) * 7919 + (y + 1000) * 6547;
   const hash3 = (x * 127 + y * 311) * 2654435761;
   
   let combined = hash1 ^ hash2 ^ hash3;
   combined = (combined ^ (combined >> 13)) * 1274126177;
   combined = combined ^ (combined >> 16);
   
   return Math.abs(combined) % artworks.length;

  }, []);

  const updateTilePositions = useCallback(() => {
    console.log("UPDATE TILE POSITIONS");
    if (!cameraRef.current || imageDataRef.current.length === 0) return;

    const camera = cameraRef.current;
    const viewWidth = (camera.right - camera.left);
    const viewHeight = (camera.top - camera.bottom);

    const centerX = offsetRef.current.x;
    const centerY = offsetRef.current.y;

    const spacingX = tileSpacingRef.current.x;
    const spacingY = tileSpacingRef.current.y;

    const gridStartX = Math.floor((centerX - viewWidth / 2) / spacingX) - 1;
    const gridStartY = Math.floor((centerY - viewHeight / 2) / spacingY) - 1;

    let tileIndex = 0;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        if (tileIndex >= tilesRef.current.length) break;
        // console.log("TILE INDEX - ", tileIndex);
        const tile = tilesRef.current[tileIndex];
        const gridX = gridStartX + gx;
        const gridY = gridStartY + gy;

        tile.position.x = (gridX * spacingX) + 4;
        tile.position.y = (gridY * spacingY) + 5.4;

        if (tile.userData.gridX !== gridX || tile.userData.gridY !== gridY) {
          tile.userData.gridX = gridX;
          tile.userData.gridY = gridY;

          const artIndex = getArtworkIndex(gridX, gridY);
          const artwork = artworks[artIndex];
          tile.userData.artPiece = artwork;

          const imgData = imageDataRef.current[artIndex];
          if (tile.material instanceof THREE.MeshBasicMaterial) {
            tile.material.map = imgData.texture;
            tile.material.needsUpdate = true;
          }

          // Update geometry to match image aspect ratio
          const tileHeight = BASE_HEIGHT;
          const tileWidth = tileHeight * imgData.aspect;
          tile.geometry.dispose();
          tile.geometry = new THREE.PlaneGeometry(tileWidth, tileHeight);
        }

        tileIndex++;
      }
    }
  }, [getArtworkIndex]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    console.log("CONTAINER", container.clientWidth, container.clientHeight);
    let animationId: number;
    let isInitialized = false;

    const init = async () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      console.log("WIDTH - ", width, "HEIGHT - ", height);

      // Load all images in parallel off main thread
      const bitmapPromises = artworks.map(art => loadImageBitmap(art.image));
      const bitmaps = await Promise.all(bitmapPromises);

      // Create textures from bitmaps (this is fast since decoding already done)
      const imageDataList: ImageData[] = [];
      let maxWidth = 0;

      for (const { bitmap, width, height } of bitmaps) {
        const texture = new THREE.CanvasTexture(bitmap);
        texture.flipY = false;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        const aspect = width / height;
        const tileWidth = BASE_HEIGHT * aspect;
        if (tileWidth > maxWidth) maxWidth = tileWidth;

        imageDataList.push({ texture, width, height, aspect });
      }

      imageDataRef.current = imageDataList;
      tileSpacingRef.current = {
        x: maxWidth + TILE_GAP,
        y: BASE_HEIGHT + TILE_GAP,
      };

      // Scene
      const scene = new THREE.Scene();
      // scene.background = new THREE.Color(0x000000);
      sceneRef.current = scene;

      // Camera
      const aspect = width / height;
      const frustumSize = 8;
      const camera = new THREE.OrthographicCamera(
        -frustumSize * aspect / 2,
        frustumSize * aspect / 2,
        frustumSize / 2,
        -frustumSize / 2,
        0.1,
        100
      );
      camera.position.z = 10;
      cameraRef.current = camera;
      // camera.zoom = 0.3;
      // camera.updateProjectionMatrix()

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      console.log("width", width, "height", height);
      renderer.setClearColor(0x000000, 0);
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Stagger GPU texture uploads across frames to avoid blocking
      let isDisposed = false;
      const uploadTexturesInBatches = (startIndex: number, batchSize: number) => {
        if (isDisposed) return;
        const endIndex = Math.min(startIndex + batchSize, imageDataList.length);
        for (let i = startIndex; i < endIndex; i++) {
          renderer.initTexture(imageDataList[i].texture);
        }
        if (endIndex < imageDataList.length) {
          requestAnimationFrame(() => uploadTexturesInBatches(endIndex, batchSize));
        }else{
          setIsLoaded(true);
        }
      };
      // Upload 4 textures per frame
      uploadTexturesInBatches(0, 4);

      // Create tiles
      const tiles: TileMesh[] = [];

      for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const gx = i % GRID_SIZE;
        const gy = Math.floor(i / GRID_SIZE);
        const artIndex = getArtworkIndex(gx, gy);
        const artwork = artworks[artIndex];
        const imgData = imageDataList[artIndex];

        const tileHeight = BASE_HEIGHT;
        const tileWidth = tileHeight * imgData.aspect;
        const geometry = new THREE.PlaneGeometry(tileWidth, tileHeight);

        const material = new THREE.MeshBasicMaterial({
          map: imgData.texture,
          transparent: true,
        });

        const mesh = new THREE.Mesh(geometry, material) as TileMesh;
        mesh.position.x = (gx * tileSpacingRef.current.x);
        mesh.position.y = (gy * tileSpacingRef.current.y);
        mesh.userData = { artPiece: artwork, gridX: gx, gridY: gy };

        scene.add(mesh);
        tiles.push(mesh);
      }
      tilesRef.current = tiles;
      isInitialized = true;
      // setIsLoaded(true);

      // Animation loop
      const animate = () => {
        animationId = requestAnimationFrame(animate);

        // Apply momentum
        if (!isDraggingRef.current) {
          offsetRef.current.x += velocityRef.current.x;
          offsetRef.current.y += velocityRef.current.y;
          velocityRef.current.x *= 0.95;
          velocityRef.current.y *= 0.95;

          if (Math.abs(velocityRef.current.x) < 0.001) velocityRef.current.x = 0;
          if (Math.abs(velocityRef.current.y) < 0.001) velocityRef.current.y = 0;
        }

        camera.position.x = offsetRef.current.x;
        camera.position.y = offsetRef.current.y;

        updateTilePositions();
        renderer.render(scene, camera);
      };
      animate();

      // Handle resize
      const handleResize = () => {
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        const newAspect = newWidth / newHeight;

        camera.left = -frustumSize * newAspect / 2;
        camera.right = frustumSize * newAspect / 2;
        camera.top = frustumSize / 2;
        camera.bottom = -frustumSize / 2;
        camera.updateProjectionMatrix();

        renderer.setSize(newWidth, newHeight);
      };
      window.addEventListener('resize', handleResize);

      // Mouse/Touch handlers
      const handlePointerDown = (clientX: number, clientY: number) => {
        isDraggingRef.current = true;
        dragDistanceRef.current = 0;
        lastPosRef.current = { x: clientX, y: clientY };
        velocityRef.current = { x: 0, y: 0 };
      };

      const handlePointerMove = (clientX: number, clientY: number) => {
        if (!isDraggingRef.current) return;

        const deltaX = (clientX - lastPosRef.current.x) * 0.01;
        const deltaY = (clientY - lastPosRef.current.y) * 0.01;

        dragDistanceRef.current += Math.abs(deltaX) + Math.abs(deltaY);

        offsetRef.current.x -= deltaX;
        offsetRef.current.y += deltaY;

        velocityRef.current.x = -deltaX;
        velocityRef.current.y = deltaY;

        lastPosRef.current = { x: clientX, y: clientY };
      };

      const handlePointerUp = () => {
        isDraggingRef.current = false;
      };

      const handleClick = (e: MouseEvent) => {
        // Only trigger click if we didn't drag
        if (dragDistanceRef.current > 0.05) return;

        const rect = container.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, camera);
        const intersects = raycasterRef.current.intersectObjects(tiles);

        if (intersects.length > 0) {
          const clickedTile = intersects[0].object as TileMesh;
          setSelectedArt(clickedTile.userData.artPiece);
          setIsModalOpen(true);
        }
      };

      // Mouse events
      const onMouseDown = (e: MouseEvent) => handlePointerDown(e.clientX, e.clientY);
      const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
      const onMouseUp = () => handlePointerUp();

      // Touch events
      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onTouchEnd = () => handlePointerUp();

      // Wheel/touchpad scrolling
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        const scrollSpeed = 0.005;
        offsetRef.current.x += e.deltaX * scrollSpeed;
        offsetRef.current.y -= e.deltaY * scrollSpeed;
      };

      container.addEventListener('wheel', onWheel, { passive: false });
      container.addEventListener('mousedown', onMouseDown);
      container.addEventListener('mousemove', onMouseMove);
      container.addEventListener('mouseup', onMouseUp);
      container.addEventListener('mouseleave', onMouseUp);
      container.addEventListener('click', handleClick);
      container.addEventListener('touchstart', onTouchStart);
      container.addEventListener('touchmove', onTouchMove);
      container.addEventListener('touchend', onTouchEnd);

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        container.removeEventListener('wheel', onWheel);
        container.removeEventListener('mousedown', onMouseDown);
        container.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('mouseup', onMouseUp);
        container.removeEventListener('mouseleave', onMouseUp);
        container.removeEventListener('click', handleClick);
        container.removeEventListener('touchstart', onTouchStart);
        container.removeEventListener('touchmove', onTouchMove);
        container.removeEventListener('touchend', onTouchEnd);

        // Stop staggered texture uploads
        isDisposed = true;

        // Dispose all tiles
        tiles.forEach(tile => {
          tile.geometry.dispose();
          if (tile.material instanceof THREE.MeshBasicMaterial) {
            tile.material.map = null;
            tile.material.dispose();
          }
          scene.remove(tile);
        });

        // Dispose textures and close ImageBitmaps
        imageDataList.forEach(d => {
          d.texture.dispose();
        });
        bitmaps.forEach(b => b.bitmap.close());

        // Clear scene
        scene.clear();

        // Dispose renderer and remove canvas
        renderer.dispose();
        renderer.forceContextLoss();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }

        // Clear refs
        sceneRef.current = null;
        cameraRef.current = null;
        rendererRef.current = null;
        tilesRef.current = [];
        imageDataRef.current = [];
      };
    };

    let cleanup: (() => void) | undefined;
    init().then(c => { cleanup = c; });

    return () => {
      if (cleanup) cleanup();
    };
  }, [getArtworkIndex, updateTilePositions]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedArt(null);
  };

  return (
    <>
    <div className="relative w-full h-full z-10">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 pointer-events-none z-10">
          <Spinner />
        </div>
      )}
    </div>
    <ArtModal
      art={selectedArt}
      isOpen={isModalOpen}
      onClose={handleCloseModal}
    />
  </>
  );
};
