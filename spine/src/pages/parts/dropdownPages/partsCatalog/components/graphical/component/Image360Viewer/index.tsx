import React, { useState, useRef } from "react";

// Routing
import { useNavigate } from "react-router-dom";

// Icons
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  // ZoomIn,
  // ZoomOut,
} from "lucide-react";

// UI Components
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Props = {
  images: string[];
  fert_no?: string | null;
};

type Position = {
  x: number;
  y: number;
};

const Image360Viewer = ({ images, fert_no }: Props) => {
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(2); // Default zoom is 2x
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const lastPosition = useRef<Position>({ x: 0, y: 0 });
  const rotateStartX = useRef<number | null>(null);
  const lastIndexRef = useRef<number>(0);
  const totalFrames = images.length;

  // Handle rotation drag
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (zoom > 2) {
      dragStartX.current = e.clientX;
      dragStartY.current = e.clientY;
    } else {
      rotateStartX.current = e.clientX;
    }
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    if (
      zoom > 2 &&
      dragStartX.current !== null &&
      dragStartY.current !== null
    ) {
      const dx = e.clientX - dragStartX.current;
      const dy = e.clientY - dragStartY.current;
      setPosition({
        x: lastPosition.current.x + dx,
        y: lastPosition.current.y + dy,
      });
    } else if (rotateStartX.current !== null) {
      const dx = e.clientX - rotateStartX.current;
      const sensitivity = 5;
      const frameChange = Math.floor(dx / sensitivity);
      let newIndex = (lastIndexRef.current + frameChange) % totalFrames;
      if (newIndex < 0) newIndex += totalFrames;
      setCurrentIndex(newIndex);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    lastIndexRef.current = currentIndex;
    lastPosition.current = position;
    rotateStartX.current = null;
    dragStartX.current = null;
    dragStartY.current = null;
  };

  // Manual frame controls
  const goToNext = () => {
    const prev = (currentIndex - 1 + totalFrames) % totalFrames;
    setCurrentIndex(prev);
    lastIndexRef.current = prev;
  };

  const goToPrevious = () => {
    const next = (currentIndex + 1) % totalFrames;
    setCurrentIndex(next);
    lastIndexRef.current = next;
  };

  // Touch support
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (zoom > 2) {
      dragStartX.current = touch.clientX;
      dragStartY.current = touch.clientY;
    } else {
      rotateStartX.current = touch.clientX;
    }
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    handleMouseMove({
      clientX: touch.clientX,
    } as unknown as React.MouseEvent<HTMLDivElement>);
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  // Reset viewer to initial state
  const handleReset = () => {
    setZoom(2); // Reset zoom to 2x default
    setPosition({ x: 0, y: 0 });
    setCurrentIndex(0);
    lastIndexRef.current = 0;
    lastPosition.current = { x: 0, y: 0 };
  };

  const handleNavigate = (agg_code: string) => {
    navigate("/parts/assembly", {
      state: {
        aggregateRequestBody: {
          fert_no: fert_no,
          agg_code: agg_code,
        },
      },
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-center items-center gap-5 ">
        <Button
          variant={"outline"}
          onClick={goToPrevious}
          className="lg:hidden"
        >
          <ArrowLeft /> Previous
        </Button>
        <div
          className={`
            rounded-xl relative overflow-hidden border border-muted w-[50%] lg:w-[100%] h-[45dvh]
            ${isDragging ? "cursor-grabbing" : zoom > 1 ? "cursor-grab" : ""}
          `}
          style={{ cursor: zoom <= 1 ? "ew-resize" : undefined }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={images[currentIndex]}
            alt={`Frame ${currentIndex}`}
            className="absolute top-1/2 left-1/2 w-full h-full object-contain select-none pointer-events-none"
            style={{
              transform: `translate(-50%, -50%) scale(${zoom}) translate(${
                position.x / zoom
              }px, ${position.y / zoom}px)`,
              transition: isDragging ? "none" : "transform 0.2s ease",
            }}
            draggable={false}
          />
          {/* Eats */}
          {[28, 27].includes(currentIndex) && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild onClick={() => handleNavigate("36")}>
                  <div className="w-4 h-4 bg-primary rounded-full absolute top-[60%] right-[20%] shadow-[0_0_10px_5px_rgba(255,0,0,0.6),0_0_20px_10px_rgba(255,0,0,0.4)] animate-pulse cursor-pointer"></div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>EATS</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          {[7, 8].includes(currentIndex) && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild onClick={() => handleNavigate("36")}>
                  <div className="w-4 h-4 bg-primary rounded-full absolute top-[60%] left-[25%] shadow-[0_0_10px_5px_rgba(255,0,0,0.6),0_0_20px_10px_rgba(255,0,0,0.4)] animate-pulse cursor-pointer"></div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>EATS</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}

          {/* Transmission */}
          {[28, 27].includes(currentIndex) && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild onClick={() => handleNavigate("43")}>
                  <div className="w-4 h-4 bg-primary rounded-full absolute top-[55%] right-[15%] shadow-[0_0_10px_5px_rgba(255,0,0,0.6),0_0_20px_10px_rgba(255,0,0,0.4)] animate-pulse cursor-pointer"></div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>TRANSMISSION</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
          {[7, 8].includes(currentIndex) && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild onClick={() => handleNavigate("43")}>
                  <div className="w-4 h-4 bg-primary rounded-full absolute top-[56%] left-[20%] shadow-[0_0_10px_5px_rgba(255,0,0,0.6),0_0_20px_10px_rgba(255,0,0,0.4)] animate-pulse cursor-pointer"></div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>TRANSMISSION</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>

        <Button variant={"outline"} onClick={goToNext} className="lg:hidden">
          Next <ArrowRight />
        </Button>
      </div>
      <div className=" flex justify-center gap-5">
        {/* <Button variant={"outline"} onClick={handleZoomOut}>
          Zoom Out <ZoomOut />
        </Button> */}
        <Button
          variant={"outline"}
          onClick={goToPrevious}
          className="hidden lg:flex"
        >
          <ArrowLeft /> Previous
        </Button>
        <Button variant={"outline"} onClick={handleReset}>
          Reset <RotateCcw />
        </Button>
        <Button
          variant={"outline"}
          onClick={goToNext}
          className="hidden lg:flex"
        >
          Next <ArrowRight />
        </Button>
        {/* <Button variant={"outline"} onClick={handleZoomIn}>
          Zoom In <ZoomIn />
        </Button> */}
      </div>
    </div>
  );
};

export default Image360Viewer;
