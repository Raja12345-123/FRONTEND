// import { useEffect, useRef, useState, useCallback } from "react";

// // UI Components
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";

// // Assets
// // import noImageAvailable from "@/assets/images/noImageAvailable.png";

// // Icons
// import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

// // Redux
// import { toggleHighlightPart } from "@/redux/slice/state/parts/partsSlice";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/redux/store/store";

// interface TwoDProps {
//   svgUrl?: string;
//   isLoading?: boolean;
//   error?: boolean;
// }

// const TwoDArt = ({ svgUrl, error = false }: TwoDProps) => {
//   const { highlightParts } = useSelector((state: RootState) => state.parts);
//   const dispatch = useDispatch();
//   const containerRef = useRef<HTMLDivElement>(null);
//   const svgContainerRef = useRef<HTMLDivElement>(null);

//   const currentRequestRef = useRef<AbortController | null>(null);

//   const [svgUrlState, setSvgUrlState] = useState<string | undefined>();
//   const [svgLoading, setSvgLoading] = useState(false);
//   const [svgLoaded, setSvgLoaded] = useState(false);
//   const [highlightVersion, setHighlightVersion] = useState(0);
//   const [fetchError, setFetchError] = useState<string | null>(null);

//   // Enhanced data loading with better debugging
//   useEffect(() => {
//     // Reset error state
//     setFetchError(null);

//     if (svgUrl && svgUrl.trim() !== "") {
//       setSvgUrlState(svgUrl.trim());
//     } else {
//       setSvgUrlState(undefined);
//       setSvgLoading(false);
//       setSvgLoaded(false);
//     }
//   }, [svgUrl]);

//   // Zoom and pan state
//   const [scale, setScale] = useState(0.6);
//   const [translateX, setTranslateX] = useState(0);
//   const [translateY, setTranslateY] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

//   const minZoom = 0.4;
//   const maxZoom = 40;
//   const zoomStep = 0.2;

//   const handleZoomIn = useCallback(() => {
//     setScale((prev) => Math.min(prev + zoomStep, maxZoom));
//   }, []);

//   const handleZoomOut = useCallback(() => {
//     setScale((prev) => Math.max(prev - zoomStep, minZoom));
//   }, []);

//   const handleReset = useCallback(() => {
//     setScale(0.6);
//     setTranslateX(0);
//     setTranslateY(0);
//   }, []);

//   // Mouse wheel zoom
//   const handleWheel = useCallback((e: WheelEvent) => {
//     e.preventDefault();
//     const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
//     setScale((prev) => Math.max(minZoom, Math.min(maxZoom, prev + delta)));
//   }, []);

//   // Mouse drag handlers
//   const handleMouseDown = useCallback(
//     (e: React.MouseEvent) => {
//       setIsDragging(true);
//       setDragStart({ x: e.clientX - translateX, y: e.clientY - translateY });
//     },
//     [translateX, translateY]
//   );

//   const handleMouseMove = useCallback(
//     (e: React.MouseEvent) => {
//       if (!isDragging) return;
//       setTranslateX(e.clientX - dragStart.x);
//       setTranslateY(e.clientY - dragStart.y);
//     },
//     [isDragging, dragStart]
//   );

//   const handleMouseUp = useCallback(() => {
//     setIsDragging(false);
//   }, []);

//   // Touch handlers for mobile
//   const handleTouchStart = useCallback(
//     (e: React.TouchEvent) => {
//       if (e.touches.length === 1) {
//         const touch = e.touches[0];
//         setIsDragging(true);
//         setDragStart({
//           x: touch.clientX - translateX,
//           y: touch.clientY - translateY,
//         });
//       }
//     },
//     [translateX, translateY]
//   );

//   const handleTouchMove = useCallback(
//     (e: React.TouchEvent) => {
//       if (!isDragging || e.touches.length !== 1) return;
//       e.preventDefault();
//       const touch = e.touches[0];
//       setTranslateX(touch.clientX - dragStart.x);
//       setTranslateY(touch.clientY - dragStart.y);
//     },
//     [isDragging, dragStart]
//   );

//   const handleTouchEnd = useCallback(() => {
//     setIsDragging(false);
//   }, []);

//   useEffect(() => {
//     if (currentRequestRef.current) {
//       currentRequestRef.current.abort();
//     }

//     if (!svgUrlState) {
//       //       if (containerRef.current) {
//       //         containerRef.current.innerHTML = `
//       //  <img src="${noImageAvailable}" alt="No SVG" class="w-full h-full object-contain" />
//       //  `;
//       //       }
//       setSvgLoaded(false);
//       setSvgLoading(false);
//       return;
//     }

//     setSvgLoading(true);
//     setSvgLoaded(false);
//     setFetchError(null);

//     const abortController = new AbortController();
//     currentRequestRef.current = abortController;

//     const timeoutId = setTimeout(() => {
//       if (!abortController.signal.aborted) {
//         abortController.abort();
//         setFetchError("Request timeout");
//         setSvgLoading(false);
//       }
//     }, 10000);

//     fetch(svgUrlState, { signal: abortController.signal })
//       .then((res) => {
//         clearTimeout(timeoutId);
//         if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
//         return res.arrayBuffer();
//       })
//       .then((buffer) => {
//         if (abortController.signal.aborted) return;

//         // Detect encoding via BOM (Byte Order Mark)
//         const view = new Uint8Array(buffer);
//         let encoding = "utf-8";

//         if (view[0] === 0xfe && view[1] === 0xff) {
//           encoding = "utf-16be";
//         } else if (view[0] === 0xff && view[1] === 0xfe) {
//           encoding = "utf-16le";
//         }

//         const decoder = new TextDecoder(encoding);
//         const svgText = decoder.decode(buffer);

//         if (!svgText.trim() || !svgText.includes("<svg")) {
//           throw new Error("Invalid SVG content received");
//         }

//         const parser = new DOMParser();
//         const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
//         const svgElement = svgDoc.querySelector("svg");

//         if (!svgElement)
//           throw new Error("Parsed SVG is invalid or missing <svg> tag");

//         if (containerRef.current) {
//           containerRef.current.innerHTML = "";
//           containerRef.current.appendChild(svgElement);
//           setSvgLoaded(true);
//           setSvgLoading(false);
//         }
//       })
//       .catch((err) => {
//         clearTimeout(timeoutId);
//         if (err.name === "AbortError") return;

//         setFetchError(err.message);
//         if (containerRef.current) {
//           containerRef.current.innerHTML = `
//  <div class="w-full h-full flex items-center justify-center">
//  <div class="text-center text-red-600">
//  <div class="text-xl mb-2">⚠️</div>
//  <div>Failed to load SVG</div>
//  <div class="text-sm text-gray-500 mt-1">${err.message}</div>
//  </div>
//  </div>
//  `;
//         }
//         setSvgLoading(false);
//         setSvgLoaded(false);
//       })
//       .finally(() => {
//         if (currentRequestRef.current === abortController) {
//           currentRequestRef.current = null;
//         }
//       });
//   }, [svgUrlState]);

//   // Setup wheel event listener
//   useEffect(() => {
//     const container = svgContainerRef.current;
//     if (!container) return;
//     container.addEventListener("wheel", handleWheel, { passive: false });
//     return () => container.removeEventListener("wheel", handleWheel);
//   }, [handleWheel]);

//   // Setup SVG text elements
//   useEffect(() => {
//     if (!svgLoaded || !containerRef.current) {
//       return;
//     }

//     const svg = containerRef.current.querySelector("svg");
//     if (!svg) {
//       return;
//     }

//     // More thorough cleanup of previous setup
//     svg.querySelectorAll('[id^="svg-number-"]').forEach((el) => {
//       el.removeAttribute("id");
//       el.removeAttribute("data-clickable-number");
//       el.removeAttribute("data-original-fill");
//       el.removeAttribute("data-original-transform");
//       el.removeAttribute("data-original-font-weight");
//       // Remove any existing event listeners by cloning the element
//       const newEl = el.cloneNode(true);
//       el.parentNode?.replaceChild(newEl, el);
//     });

//     // Find all text elements
//     const allTexts = svg.querySelectorAll("text");

//     // Filter only those with numeric content (integers)
//     const numericTexts = Array.from(allTexts).filter((el) =>
//       /^\d+$/.test(el.textContent?.trim() || "")
//     );

//     // Store click handlers for cleanup
//     const clickHandlers = new Map<Element, (e: Event) => void>();

//     numericTexts.forEach((el) => {
//       const number = el.textContent?.trim() || "";
//       const partNumber = parseInt(number, 10);
//       const id = `svg-number-${number}`;
//       el.id = id;
//       el.setAttribute("data-clickable-number", "true");

//       // Enable pointer events and cursor style for this element
//       (el as SVGTextElement).style.cssText = `
//  transition: none !important;
//  animation: none !important;
//  pointer-events: auto !important;
//  cursor: pointer !important;
//  `;

//       const computedStyle = getComputedStyle(el);
//       // Store original styles
//       if (!el.hasAttribute("data-original-fill")) {
//         const fillAttr = el.getAttribute("fill");
//         const computedFill = fillAttr || computedStyle.fill || "#000000";
//         el.setAttribute("data-original-fill", computedFill);
//       }
//       if (!el.hasAttribute("data-original-transform")) {
//         el.setAttribute(
//           "data-original-transform",
//           el.getAttribute("transform") || ""
//         );
//       }
//       if (!el.hasAttribute("data-original-font-weight")) {
//         el.setAttribute(
//           "data-original-font-weight",
//           computedStyle.fontWeight || "normal"
//         );
//       }

//       // Create click handler
//       const handleClick = (e: Event) => {
//         e.stopPropagation();
//         dispatch(toggleHighlightPart(partNumber));
//       };

//       clickHandlers.set(el, handleClick);
//       el.addEventListener("click", handleClick);
//     });

//     // Cleanup function to remove event listeners
//     return () => {
//       clickHandlers.forEach((handler, element) => {
//         element.removeEventListener("click", handler);
//       });
//     };
//   }, [svgLoaded, dispatch]);

//   // Apply highlights to SVG text elements
//   const updateHighlights = useCallback(() => {
//     if (!svgLoaded || !containerRef.current) {
//       return;
//     }

//     const svg = containerRef.current.querySelector("svg");
//     if (!svg) return;

//     // Reset all clickable text elements
//     svg.querySelectorAll("text[data-clickable-number='true']").forEach((el) => {
//       const textEl = el as SVGTextElement;
//       const originalFill = el.getAttribute("data-original-fill") || "#000000";
//       const originalTransform =
//         el.getAttribute("data-original-transform") || "";
//       const originalFontWeight =
//         el.getAttribute("data-original-font-weight") || "normal";

//       textEl.classList.remove("highlighted-part");
//       textEl.setAttribute("fill", originalFill);
//       textEl.setAttribute("font-weight", originalFontWeight);
//       textEl.setAttribute("transform", originalTransform);
//       textEl.removeAttribute("transform-origin");

//       textEl.style.cssText = `
//  pointer-events: auto !important;
//  cursor: pointer !important;
//  transition: none !important;
//  animation: none !important;
//  `;
//     });

//     // Apply highlights based on highlightParts array
//     if (highlightParts.length > 0) {
//       highlightParts.forEach((partNumber: number) => {
//         const allTextElements = svg.querySelectorAll("text");

//         allTextElements.forEach((el) => {
//           if (el.textContent?.trim() === String(partNumber)) {
//             el.classList.add("highlighted-part");

//             // Highlight styling
//             el.setAttribute("fill", "red");
//             el.style.stroke = "black";
//             el.style.strokeWidth = "0.3px";
//             el.style.fontWeight = "bold";

//             // Scale font size up
//             const computedFontSize = window.getComputedStyle(el).fontSize;
//             const numericFontSize = parseFloat(computedFontSize);
//             const scaledFontSize = numericFontSize * 1.5;
//             el.style.fontSize = `${scaledFontSize}px`;
//           }
//         });
//       });
//     }
//   }, [svgLoaded, highlightParts]);

//   // Effect to handle highlighting - with debouncing
//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setHighlightVersion((prev) => prev + 1);
//     }, 10);
//     return () => clearTimeout(timeoutId);
//   }, [highlightParts]);

//   // Effect to apply highlights
//   useEffect(() => {
//     if (highlightVersion > 0) {
//       updateHighlights();
//     }
//   }, [highlightVersion, updateHighlights]);

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       if (currentRequestRef.current) {
//         currentRequestRef.current.abort();
//       }
//     };
//   }, []);

//   // Handle prop error state ONLY
//   if (error) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center text-primary">
//           <div className="text-sm text-gray-500 mt-1">
//             Please try refreshing the page
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Handle fetch error state
//   if (fetchError) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center text-primary">
//           <div>Failed to load SVG</div>
//           <div className="text-sm text-gray-500 mt-1">{fetchError}</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <style>{`
//  .svg-container {
//  transition: transform 0.1s ease-out;
//  transform-origin: center center;
//  will-change: transform;
//  }

//  .dragging {
//  cursor: grabbing !important;
//  }

//  /* Base styles for clickable numbers */
//  .svg-container text[data-clickable-number="true"] {
//  cursor: pointer !important;
//  pointer-events: auto !important;
//  }

//  /* Hover effect only for non-highlighted parts */
//  .svg-container text[data-clickable-number="true"]:not(.highlighted-part):hover {
//  opacity: 0.7;
//  filter: brightness(1.2);
//  }

//  /* Highlighted parts - higher specificity */
//  .svg-container text.highlighted-part {
//  fill: red !important;
//  font-weight: bold !important;
//  transform-origin: center center !important;
//  z-index: 100;
//  }

//  /* Ensure highlighted parts don't change on hover */
//  .svg-container text.highlighted-part:hover {
//  opacity: 1 !important;
//  filter: none !important;
//  fill: red !important;
//  }
//  `}</style>

//       <div className="w-full h-full relative">
//         {/* Show loading overlay OVER the container, don't replace it */}
//         {/* {svgLoading && svgUrlState && ( */}
//         {svgLoading && svgUrlState && (
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 "></div>
//           </div>
//         )}

//         <div
//           ref={svgContainerRef}
//           className={`w-full h-full overflow-hidden flex justify-center items-center ${
//             isDragging ? "dragging" : "cursor-grab"
//           }`}
//           onMouseDown={handleMouseDown}
//           onMouseMove={handleMouseMove}
//           onMouseUp={handleMouseUp}
//           onMouseLeave={handleMouseUp}
//           onTouchStart={handleTouchStart}
//           onTouchMove={handleTouchMove}
//           onTouchEnd={handleTouchEnd}
//         >
//           <div
//             ref={containerRef}
//             className="svg-container select-none"
//             style={{
//               transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
//               contain: "layout style paint",
//               isolation: "isolate",
//             }}
//           />
//         </div>

//         {!svgUrlState && !svgLoading && (
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="text-center text-gray-500">
//               <div className="text-sm mt-1">No SVG URL provided</div>
//               <div className="text-xs text-gray-400 mt-1">
//                 SVG will appear here once a URL is provided
//               </div>
//             </div>
//           </div>
//         )}

//         <div className="absolute bottom-4 right-4 md:bottom-2 md:right-2 z-10 flex gap-5 bg-white p-2 rounded-2xl shadow-md">
//           <Tooltip>
//             <TooltipTrigger>
//               <ZoomIn
//                 onClick={handleZoomIn}
//                 size={20}
//                 className="cursor-pointer hover:text-primary"
//               />
//             </TooltipTrigger>
//             <TooltipContent>
//               <p>Zoom In</p>
//             </TooltipContent>
//           </Tooltip>

//           <Tooltip>
//             <TooltipTrigger>
//               <RotateCcw
//                 onClick={handleReset}
//                 size={20}
//                 className="cursor-pointer hover:text-primary"
//               />
//             </TooltipTrigger>
//             <TooltipContent>
//               <p>Reset</p>
//             </TooltipContent>
//           </Tooltip>

//           <Tooltip>
//             <TooltipTrigger>
//               <ZoomOut
//                 onClick={handleZoomOut}
//                 size={20}
//                 className="cursor-pointer hover:text-primary"
//               />
//             </TooltipTrigger>
//             <TooltipContent>
//               <p>Zoom Out</p>
//             </TooltipContent>
//           </Tooltip>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TwoDArt;

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from "react";

// UI Components
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Icons
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

// Redux
import { toggleHighlightPart } from "@/redux/slice/state/parts/partsSlice";
import { setPrintRefHtml } from "@/redux/slice/state/global/globalSlice";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";

interface TwoDProps {
  svgUrl?: string;
  isLoading?: boolean;
  error?: boolean;
}

const TwoDArt = ({ svgUrl, error = false }: TwoDProps) => {
  const assemblyName = localStorage.getItem("thirdValue") || "Assembly";
  const { highlightParts } = useSelector((state: RootState) => state.parts);
  const dispatch = useDispatch();
  const containerRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const currentRequestRef = useRef<AbortController | null>(null);

  const [svgUrlState, setSvgUrlState] = useState<string | undefined>();
  const [svgLoading, setSvgLoading] = useState(false);
  const [svgLoaded, setSvgLoaded] = useState(false);
  const [highlightVersion, setHighlightVersion] = useState(0);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Zoom and pan state
  const [scale, setScale] = useState(0.6);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const minZoom = 0.4;
  const maxZoom = 40;
  const zoomStep = 0.2;

  // Generate print HTML for the SVG
  // const generatePrintHTML = useCallback(() => {
  //   if (!svgLoaded || !containerRef.current) {
  //     return "";
  //   }

  //   const svg = containerRef.current.querySelector("svg");
  //   if (!svg) {
  //     return "";
  //   }

  //   // Clone the SVG to avoid modifying the original
  //   const svgClone = svg.cloneNode(true) as SVGElement;

  //   // Remove transform styles and reset to original state for print
  //   svgClone.style.transform = "";
  //   svgClone.style.transformOrigin = "";

  //   // Ensure SVG has proper viewBox for printing
  //   if (!svgClone.getAttribute("viewBox")) {
  //     const bbox = svg.getBBox();
  //     svgClone.setAttribute(
  //       "viewBox",
  //       `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`
  //     );
  //   }

  //   // Set consistent size for print
  //   svgClone.setAttribute("width", "100%");
  //   svgClone.setAttribute("height", "auto");
  //   svgClone.style.maxWidth = "100%";
  //   svgClone.style.height = "auto";

  //   return `
  //     <div style="width: 50%; padding: 20px; page-break-after: always; box-sizing: border-box;">
  //       <div style="margin-bottom: 20px; text-align: center;">
  //         <h2 style="margin: 0; font-size: 16px; color: #333;">
  // Assembly - ${assemblyName}
  //         </h2>
  //       </div>
  //       <div style="width: 100%; display: flex; justify-content: center; align-items: center; min-height: 400px;">
  //         ${svgClone.outerHTML}
  //       </div>
  //     </div>
  //   `;
  // }, [svgLoaded]);

  // Generate print HTML for the SVG
  const generatePrintHTML = useCallback(() => {
    if (!svgLoaded || !containerRef.current) {
      return "";
    }

    const svg = containerRef.current.querySelector("svg");
    if (!svg) {
      return "";
    }

    // Clone the SVG to avoid modifying the original
    const svgClone = svg.cloneNode(true) as SVGElement;

    // Remove transform styles and reset to original state for print
    svgClone.style.transform = "";
    svgClone.style.transformOrigin = "";

    // Ensure SVG has proper viewBox for printing
    if (!svgClone.getAttribute("viewBox")) {
      const bbox = svg.getBBox();
      svgClone.setAttribute(
        "viewBox",
        `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`
      );
    }

    // Set consistent size for print - make it responsive
    svgClone.setAttribute("width", "100%");
    svgClone.setAttribute("height", "auto");
    svgClone.style.maxWidth = "90%"; // Slightly smaller to ensure it fits
    svgClone.style.maxHeight = "80vh"; // Limit height to fit on page
    svgClone.style.height = "auto";

    return `
    <div style="width: 100%; padding: 20px; page-break-after: always; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 90vh;">
      <div style="margin-bottom: 30px; text-align: center; width: 100%;">
        <h2 style="margin: 0; font-size: 18px; color: #333; font-weight: bold;">
          Assembly - ${assemblyName}
        </h2>
      </div>
      <div style="width: 100%; display: flex; justify-content: center; align-items: center; flex-grow: 1;">
        ${svgClone.outerHTML}
      </div>
    </div>
  `;
  }, [svgLoaded, assemblyName]);

  // Save SVG print HTML to Redux
  useLayoutEffect(() => {
    const printHTML = generatePrintHTML();
    dispatch(
      setPrintRefHtml({
        key: "art",
        html: printHTML,
      })
    );
  }, [dispatch, svgLoaded, highlightParts, generatePrintHTML]);

  const handleZoomIn = useCallback(() => {
    setScale((prev) => Math.min(prev + zoomStep, maxZoom));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((prev) => Math.max(prev - zoomStep, minZoom));
  }, []);

  const handleReset = useCallback(() => {
    setScale(0.6);
    setTranslateX(0);
    setTranslateY(0);
  }, []);

  // Mouse wheel zoom
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
    setScale((prev) => Math.max(minZoom, Math.min(maxZoom, prev + delta)));
  }, []);

  // Mouse drag handlers
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      setDragStart({ x: e.clientX - translateX, y: e.clientY - translateY });
    },
    [translateX, translateY]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      setTranslateX(e.clientX - dragStart.x);
      setTranslateY(e.clientY - dragStart.y);
    },
    [isDragging, dragStart]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch handlers for mobile
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        setIsDragging(true);
        setDragStart({
          x: touch.clientX - translateX,
          y: touch.clientY - translateY,
        });
      }
    },
    [translateX, translateY]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      const touch = e.touches[0];
      setTranslateX(touch.clientX - dragStart.x);
      setTranslateY(touch.clientY - dragStart.y);
    },
    [isDragging, dragStart]
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Enhanced data loading with better debugging
  useEffect(() => {
    setFetchError(null);

    if (svgUrl && svgUrl.trim() !== "") {
      setSvgUrlState(svgUrl.trim());
    } else {
      setSvgUrlState(undefined);
      setSvgLoading(false);
      setSvgLoaded(false);
    }
  }, [svgUrl]);

  // useEffect(() => {
  //   if (currentRequestRef.current) {
  //     currentRequestRef.current.abort();
  //   }

  //   if (!svgUrlState) {
  //     setSvgLoaded(false);
  //     setSvgLoading(false);
  //     return;
  //   }

  //   setSvgLoading(true);
  //   setSvgLoaded(false);
  //   setFetchError(null);

  //   const abortController = new AbortController();
  //   currentRequestRef.current = abortController;

  //   const timeoutId = setTimeout(() => {
  //     if (!abortController.signal.aborted) {
  //       abortController.abort();
  //       setFetchError("Request timeout");
  //       setSvgLoading(false);
  //     }
  //   }, 10000);

  //   fetch(svgUrlState, { signal: abortController.signal })
  //     .then((res) => {
  //       clearTimeout(timeoutId);
  //       if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  //       return res.arrayBuffer();
  //     })
  //     .then((buffer) => {
  //       if (abortController.signal.aborted) return;

  //       // Detect encoding via BOM (Byte Order Mark)
  //       const view = new Uint8Array(buffer);
  //       let encoding = "utf-8";

  //       if (view[0] === 0xfe && view[1] === 0xff) {
  //         encoding = "utf-16be";
  //       } else if (view === 0xff && view[1] === 0xfe) {
  //         encoding = "utf-16le";
  //       }

  //       const decoder = new TextDecoder(encoding);
  //       const svgText = decoder.decode(buffer);

  //       if (!svgText.trim() || !svgText.includes("<svg")) {
  //         throw new Error("Invalid SVG content received");
  //       }

  //       const parser = new DOMParser();
  //       const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
  //       const svgElement = svgDoc.querySelector("svg");

  //       if (!svgElement)
  //         throw new Error("Parsed SVG is invalid or missing <svg> tag");

  //       if (containerRef.current) {
  //         containerRef.current.innerHTML = "";
  //         containerRef.current.appendChild(svgElement);
  //         setSvgLoaded(true);
  //         setSvgLoading(false);
  //       }
  //     })
  //     .catch((err) => {
  //       clearTimeout(timeoutId);
  //       if (err.name === "AbortError") return;

  //       setFetchError(err.message);
  //       if (containerRef.current) {
  //         containerRef.current.innerHTML = `
  //           <div class="w-full h-full flex items-center justify-center">
  //             <div class="text-center text-red-600">
  //               <div class="text-xl mb-2">⚠️</div>
  //               <div>Failed to load SVG</div>
  //               <div class="text-sm text-gray-500 mt-1">${err.message}</div>
  //             </div>
  //           </div>
  //         `;
  //       }
  //       setSvgLoading(false);
  //       setSvgLoaded(false);
  //     })
  //     .finally(() => {
  //       if (currentRequestRef.current === abortController) {
  //         currentRequestRef.current = null;
  //       }
  //     });
  // }, [svgUrlState]);

  // Setup wheel event listener

  useEffect(() => {
    if (currentRequestRef.current) {
      currentRequestRef.current.abort();
    }

    if (!svgUrlState) {
      //       if (containerRef.current) {
      //         containerRef.current.innerHTML = `
      //  <img src="${noImageAvailable}" alt="No SVG" class="w-full h-full object-contain" />
      //  `;
      //       }
      setSvgLoaded(false);
      setSvgLoading(false);
      return;
    }

    setSvgLoading(true);
    setSvgLoaded(false);
    setFetchError(null);

    const abortController = new AbortController();
    currentRequestRef.current = abortController;

    const timeoutId = setTimeout(() => {
      if (!abortController.signal.aborted) {
        abortController.abort();
        setFetchError("Request timeout");
        setSvgLoading(false);
      }
    }, 10000);

    fetch(svgUrlState, { signal: abortController.signal })
      .then((res) => {
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        if (abortController.signal.aborted) return;

        // Detect encoding via BOM (Byte Order Mark)
        const view = new Uint8Array(buffer);
        let encoding = "utf-8";

        if (view[0] === 0xfe && view[1] === 0xff) {
          encoding = "utf-16be";
        } else if (view[0] === 0xff && view[1] === 0xfe) {
          encoding = "utf-16le";
        }

        const decoder = new TextDecoder(encoding);
        const svgText = decoder.decode(buffer);

        if (!svgText.trim() || !svgText.includes("<svg")) {
          throw new Error("Invalid SVG content received");
        }

        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
        const svgElement = svgDoc.querySelector("svg");

        if (!svgElement)
          throw new Error("Parsed SVG is invalid or missing <svg> tag");

        if (containerRef.current) {
          containerRef.current.innerHTML = "";
          containerRef.current.appendChild(svgElement);
          setSvgLoaded(true);
          setSvgLoading(false);
        }
      })
      .catch((err) => {
        clearTimeout(timeoutId);
        if (err.name === "AbortError") return;

        setFetchError(err.message);
        if (containerRef.current) {
          containerRef.current.innerHTML = `
 <div class="w-full h-full flex items-center justify-center">
 <div class="text-center text-red-600">
 <div class="text-xl mb-2">⚠️</div>
 <div>Failed to load SVG</div>
 <div class="text-sm text-gray-500 mt-1">${err.message}</div>
 </div>
 </div>
 `;
        }
        setSvgLoading(false);
        setSvgLoaded(false);
      })
      .finally(() => {
        if (currentRequestRef.current === abortController) {
          currentRequestRef.current = null;
        }
      });
  }, [svgUrlState]);

  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  // Setup SVG text elements
  useEffect(() => {
    if (!svgLoaded || !containerRef.current) {
      return;
    }

    const svg = containerRef.current.querySelector("svg");
    if (!svg) {
      return;
    }

    // More thorough cleanup of previous setup
    svg.querySelectorAll('[id^="svg-number-"]').forEach((el) => {
      el.removeAttribute("id");
      el.removeAttribute("data-clickable-number");
      el.removeAttribute("data-original-fill");
      el.removeAttribute("data-original-transform");
      el.removeAttribute("data-original-font-weight");
      // Remove any existing event listeners by cloning the element
      const newEl = el.cloneNode(true);
      el.parentNode?.replaceChild(newEl, el);
    });

    // Find all text elements
    const allTexts = svg.querySelectorAll("text");

    // Filter only those with numeric content (integers)
    const numericTexts = Array.from(allTexts).filter((el) =>
      /^\d+$/.test(el.textContent?.trim() || "")
    );

    // Store click handlers for cleanup
    const clickHandlers = new Map<Element, (e: Event) => void>();

    numericTexts.forEach((el) => {
      const number = el.textContent?.trim() || "";
      const partNumber = parseInt(number, 10);
      const id = `svg-number-${number}`;
      el.id = id;
      el.setAttribute("data-clickable-number", "true");

      // Enable pointer events and cursor style for this element
      (el as SVGTextElement).style.cssText = `
        transition: none !important;
        animation: none !important;
        pointer-events: auto !important;
        cursor: pointer !important;
      `;

      const computedStyle = getComputedStyle(el);
      // Store original styles
      if (!el.hasAttribute("data-original-fill")) {
        const fillAttr = el.getAttribute("fill");
        const computedFill = fillAttr || computedStyle.fill || "#000000";
        el.setAttribute("data-original-fill", computedFill);
      }
      if (!el.hasAttribute("data-original-transform")) {
        el.setAttribute(
          "data-original-transform",
          el.getAttribute("transform") || ""
        );
      }
      if (!el.hasAttribute("data-original-font-weight")) {
        el.setAttribute(
          "data-original-font-weight",
          computedStyle.fontWeight || "normal"
        );
      }

      // Create click handler
      const handleClick = (e: Event) => {
        e.stopPropagation();
        dispatch(toggleHighlightPart(partNumber));
      };

      clickHandlers.set(el, handleClick);
      el.addEventListener("click", handleClick);
    });

    // Cleanup function to remove event listeners
    return () => {
      clickHandlers.forEach((handler, element) => {
        element.removeEventListener("click", handler);
      });
    };
  }, [svgLoaded, dispatch]);

  // Apply highlights to SVG text elements
  const updateHighlights = useCallback(() => {
    if (!svgLoaded || !containerRef.current) {
      return;
    }

    const svg = containerRef.current.querySelector("svg");
    if (!svg) return;

    // Reset all clickable text elements
    svg.querySelectorAll("text[data-clickable-number='true']").forEach((el) => {
      const textEl = el as SVGTextElement;
      const originalFill = el.getAttribute("data-original-fill") || "#000000";
      const originalTransform =
        el.getAttribute("data-original-transform") || "";
      const originalFontWeight =
        el.getAttribute("data-original-font-weight") || "normal";

      textEl.classList.remove("highlighted-part");
      textEl.setAttribute("fill", originalFill);
      textEl.setAttribute("font-weight", originalFontWeight);
      textEl.setAttribute("transform", originalTransform);
      textEl.removeAttribute("transform-origin");

      textEl.style.cssText = `
        pointer-events: auto !important;
        cursor: pointer !important;
        transition: none !important;
        animation: none !important;
      `;
    });

    // Apply highlights based on highlightParts array
    if (highlightParts.length > 0) {
      highlightParts.forEach((partNumber: number) => {
        const allTextElements = svg.querySelectorAll("text");

        allTextElements.forEach((el) => {
          if (el.textContent?.trim() === String(partNumber)) {
            el.classList.add("highlighted-part");

            // Highlight styling
            el.setAttribute("fill", "red");
            el.style.stroke = "black";
            el.style.strokeWidth = "0.3px";
            el.style.fontWeight = "bold";

            // Scale font size up
            const computedFontSize = window.getComputedStyle(el).fontSize;
            const numericFontSize = parseFloat(computedFontSize);
            const scaledFontSize = numericFontSize * 1.5;
            el.style.fontSize = `${scaledFontSize}px`;
          }
        });
      });
    }
  }, [svgLoaded, highlightParts]);

  // Effect to handle highlighting - with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setHighlightVersion((prev) => prev + 1);
    }, 10);
    return () => clearTimeout(timeoutId);
  }, [highlightParts]);

  // Effect to apply highlights
  useEffect(() => {
    if (highlightVersion > 0) {
      updateHighlights();
    }
  }, [highlightVersion, updateHighlights]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (currentRequestRef.current) {
        currentRequestRef.current.abort();
      }
    };
  }, []);

  // Handle prop error state ONLY
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-primary">
          <div className="text-sm text-gray-500 mt-1">
            Please try refreshing the page
          </div>
        </div>
      </div>
    );
  }

  // Handle fetch error state
  if (fetchError) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-primary">
          <div>Failed to load SVG</div>
          <div className="text-sm text-gray-500 mt-1">{fetchError}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .svg-container {
          transition: transform 0.1s ease-out;
          transform-origin: center center;
          will-change: transform;
        }
        
        .dragging {
          cursor: grabbing !important;
        }

        /* Base styles for clickable numbers */
        .svg-container text[data-clickable-number="true"] {
          cursor: pointer !important;
          pointer-events: auto !important;
        }

        /* Hover effect only for non-highlighted parts */
        .svg-container text[data-clickable-number="true"]:not(.highlighted-part):hover {
          opacity: 0.7;
          filter: brightness(1.2);
        }

        /* Highlighted parts - higher specificity */
        .svg-container text.highlighted-part {
          fill: red !important;
          font-weight: bold !important;
          transform-origin: center center !important;
          z-index: 100;
        }

        /* Ensure highlighted parts don't change on hover */
        .svg-container text.highlighted-part:hover {
          opacity: 1 !important;
          filter: none !important;
          fill: red !important;
        }
      `}</style>

      <div className="w-full h-full relative">
        {svgLoading && svgUrlState && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 "></div>
          </div>
        )}

        <div
          ref={svgContainerRef}
          className={`w-full h-full overflow-hidden flex justify-center items-center ${
            isDragging ? "dragging" : "cursor-grab"
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={containerRef}
            className="svg-container select-none"
            style={{
              transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
              contain: "layout style paint",
              isolation: "isolate",
            }}
          />
        </div>

        {!svgUrlState && !svgLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-sm mt-1">No SVG URL provided</div>
              <div className="text-xs text-gray-400 mt-1">
                SVG will appear here once a URL is provided
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-4 right-4 md:bottom-2 md:right-2 z-10 flex gap-5 bg-white p-2 rounded-2xl shadow-md">
          <Tooltip>
            <TooltipTrigger>
              <ZoomIn
                onClick={handleZoomIn}
                size={20}
                className="cursor-pointer hover:text-primary"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Zoom In</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger>
              <RotateCcw
                onClick={handleReset}
                size={20}
                className="cursor-pointer hover:text-primary"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Reset</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger>
              <ZoomOut
                onClick={handleZoomOut}
                size={20}
                className="cursor-pointer hover:text-primary"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Zoom Out</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </>
  );
};

export default TwoDArt;
