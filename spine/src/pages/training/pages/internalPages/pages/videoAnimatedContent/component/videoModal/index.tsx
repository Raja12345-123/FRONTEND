// import { useEffect } from "react";

// //UI Components
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Slider } from "@/components/ui/slider";

// //Assets
// import bus_body_building_guidline from "@/assets/videos/bus_body_building_guidline.mp4";

// //Icons
// import {
//   Loader2,
//   Maximize,
//   MessageCircle,
//   MoreVertical,
//   Pause,
//   Play,
//   RotateCcw,
//   RotateCw,
//   Volume2,
//   VolumeX,
// } from "lucide-react";

// //Hooks
// import { useVideoPlayer } from "@/hooks/useVideoPlayer";

// //Redux
// import { closeVideoModal } from "@/redux/slice/state/training/trainingSlice";
// import { RootState } from "@/redux/store/store";
// import { useDispatch, useSelector } from "react-redux";

// //Types
// interface Video {
//   id: string;
//   title: string;
//   thumbnail: string;
//   duration: string;
//   author: {
//     name: string;
//     id: string;
//   };
//   views: number;
//   uploadedAt: string;
//   videoUrl: string;
// }

// const video: Video = {
//   id: "1",
//   title: "Wheel Rim run-out checking process",
//   thumbnail: "/placeholder.svg?height=180&width=320",
//   duration: "0:09",
//   author: {
//     name: "Abhishek Adaniya",
//     id: "42548",
//   },
//   views: 515,
//   uploadedAt: "2 Days ago",
//   videoUrl: `${bus_body_building_guidline}`,
// };

// const VideoModal = () => {
//   const {
//     videoRef,
//     volume,
//     duration,
//     currentTime,
//     isPlaying,
//     showVolumeSlider,
//     isMuted,
//     formatTime,
//     setCurrentTime,
//     setIsPlaying,
//     setShowVolumeSlider,
//     togglePlay,
//     toggleMute,
//     handleVolumeChange,
//     handleSeek,
//     skipBackward,
//     skipForward,
//     enterFullscreen,
//     handleTimeUpdate,
//     handleLoadedMetadata,
//     handleVideoEnd,
//   } = useVideoPlayer();

//   const dispatch = useDispatch();

//   const { isVideoModalOpen } = useSelector(
//     (state: RootState) => state.training
//   );

//   // Reset video time and pause when modal opens
//   useEffect(() => {
//     if (isVideoModalOpen && videoRef.current) {
//       setCurrentTime(0);
//       videoRef.current.currentTime = 0;
//       setIsPlaying(false);
//     }
//   }, [isVideoModalOpen]);

//   // Close modal handler and reset video state
//   const handleClose = () => {
//     if (isVideoModalOpen && videoRef.current) {
//       setCurrentTime(0);
//       videoRef.current.currentTime = 0;
//       setIsPlaying(false);
//     }
//     dispatch(closeVideoModal());
//   };

//   return (
//     <Dialog
//       open={isVideoModalOpen}
//       onOpenChange={(open) => !open && handleClose()}
//     >
//       <DialogContent className="lg:max-w-[60dvw] p-0 overflow-hidden bg-black text-white rounded-[20px] border-none [&>button]:size-10 [&>button]:bg-black [&>button]:justify-center [&>button]:flex [&>button]:items-center [&>button]:rounded-full ">
//         {/* Loading state */}
//         {false && (
//           <div className="flex items-center justify-center h-[400px]">
//             <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
//           </div>
//         )}

//         {/* Error state */}
//         {false && (
//           <div className="flex items-center justify-center h-[400px]">
//             <p className="text-red-500">Failed to load video</p>
//           </div>
//         )}

//         {/* Video player */}
//         {video && (
//           <>
//             <div className="relative">
//               <video
//                 ref={videoRef}
//                 className="w-full h-auto"
//                 onTimeUpdate={handleTimeUpdate}
//                 onLoadedMetadata={handleLoadedMetadata}
//                 src={video.videoUrl}
//                 onClick={togglePlay}
//                 onEnded={handleVideoEnd}
//               />

//               {/* Controls overlay */}
//               <div className="absolute bottom-0 left-0 right-0 py-4 px-10 bg-gradient-to-b space-y-4 to-transparent">
//                 <div className="flex justify-between items-end">
//                   <DialogHeader>
//                     <DialogTitle className="text-2xl font-medium text-white">
//                       {video.title}
//                     </DialogTitle>
//                     <p className="text-[16px] font-normal text-gray-300">
//                       by {video.author.name || "admin"}
//                     </p>
//                   </DialogHeader>
//                   <span className="text-sm text-white">
//                     {formatTime(currentTime)} / {formatTime(duration || 0)}
//                   </span>
//                 </div>

//                 {/* Progress slider */}
//                 <Slider
//                   value={[currentTime]}
//                   min={0}
//                   max={duration || 100}
//                   step={0.1}
//                   onValueChange={handleSeek}
//                   className="h-[2px]"
//                 />

//                 {/* Playback controls */}
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="text-white hover:bg-white/20 rounded-full"
//                       onClick={togglePlay}
//                     >
//                       {isPlaying ? (
//                         <Pause className="h-5 w-5" />
//                       ) : (
//                         <Play className="h-5 w-5" />
//                       )}
//                     </Button>

//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="text-white hover:bg-white/20 rounded-full"
//                       onClick={skipBackward}
//                     >
//                       <RotateCcw className="h-5 w-5" />
//                     </Button>

//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="text-white hover:bg-white/20 rounded-full"
//                       onClick={skipForward}
//                     >
//                       <RotateCw className="h-5 w-5" />
//                     </Button>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <div className="relative">
//                       <Button
//                         variant="ghost"
//                         size="icon"
//                         className="text-white hover:bg-white/20 rounded-full"
//                         onClick={toggleMute}
//                         onMouseEnter={() => setShowVolumeSlider(true)}
//                         onMouseLeave={() => setShowVolumeSlider(false)}
//                       >
//                         {isMuted || volume === 0 ? (
//                           <VolumeX className="h-5 w-5" />
//                         ) : (
//                           <Volume2 className="h-5 w-5" />
//                         )}
//                       </Button>

//                       {/* Volume slider on hover */}
//                       {showVolumeSlider && (
//                         <div
//                           className="absolute bottom-full left-0 mb-2 p-2 bg-black/80 rounded-md w-24"
//                           onMouseEnter={() => setShowVolumeSlider(true)}
//                           onMouseLeave={() => setShowVolumeSlider(false)}
//                         >
//                           <Slider
//                             value={[isMuted ? 0 : volume]}
//                             min={0}
//                             max={1}
//                             step={0.01}
//                             onValueChange={handleVolumeChange}
//                           />
//                         </div>
//                       )}
//                     </div>

//                     <button className="p-2 rounded-full hover:bg-white/10">
//                       <MessageCircle size={20} />
//                     </button>

//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="text-white hover:bg-white/20 rounded-full"
//                       onClick={enterFullscreen}
//                     >
//                       <Maximize className="h-5 w-5" />
//                     </Button>

//                     <Button
//                       variant="ghost"
//                       size="icon"
//                       className="text-white hover:bg-white/20 rounded-full"
//                     >
//                       <MoreVertical className="h-5 w-5" />
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default VideoModal;

import { useEffect } from "react";

//UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

//Assets
// import bus_body_building_guidline from "@/assets/videos/bus_body_building_guidline.mp4";

//Icons
import {
  Loader2,
  Maximize,
  MessageCircle,
  MoreVertical,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";

//Hooks
import { useVideoPlayer } from "@/hooks/useVideoPlayer";

//Redux
import { closeVideoModal } from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

// //Types
// interface Video {
//   id: string;
//   title: string;
//   thumbnail: string;
//   duration: string;
//   author: {
//     name: string;
//     id: string;
//   };
//   views: number;
//   uploadedAt: string;
//   videoUrl: string;
// }

// const video: Video = {
//   id: "1",
//   title: "Wheel Rim run-out checking process",
//   thumbnail: "/placeholder.svg?height=180&width=320",
//   duration: "0:09",
//   author: {
//     name: "Abhishek Adaniya",
//     id: "42548",
//   },
//   views: 515,
//   uploadedAt: "2 Days ago",
//   videoUrl: `${bus_body_building_guidline}`,
// };

const VideoModal = () => {
  const {
    videoRef,
    volume,
    duration,
    currentTime,
    isPlaying,
    showVolumeSlider,
    isMuted,
    formatTime,
    setCurrentTime,
    setIsPlaying,
    setShowVolumeSlider,
    togglePlay,
    toggleMute,
    handleVolumeChange,
    handleSeek,
    skipBackward,
    skipForward,
    enterFullscreen,
    handleTimeUpdate,
    handleLoadedMetadata,
    handleVideoEnd,
  } = useVideoPlayer();

  const dispatch = useDispatch();

  const { isVideoModalOpen, selectedVideo } = useSelector(
    (state: RootState) => state.training
  );

  // Reset video time and pause when modal opens
  useEffect(() => {
    if (isVideoModalOpen && videoRef.current) {
      setCurrentTime(0);
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isVideoModalOpen]);

  // Close modal handler and reset video state
  const handleClose = () => {
    if (isVideoModalOpen && videoRef.current) {
      setCurrentTime(0);
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    dispatch(closeVideoModal());
  };

  return (
    <Dialog
      open={isVideoModalOpen}
      onOpenChange={(open) => !open && handleClose()}
    >
      <DialogContent
        className="w-[60dvw]  p-0 overflow-hidden bg-black text-white rounded-[20px] border-none 
    [&>button]:size-10 [&>button]:bg-black [&>button]:justify-center [&>button]:flex [&>button]:items-center [&>button]:rounded-full sm:w-[90vw]"
      >
        {/* Loading State */}
        {false && (
          <div className="flex items-center justify-center h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        )}

        {/* Error State */}
        {false && (
          <div className="flex items-center justify-center h-[400px]">
            <p className="text-red-500">Failed to load video</p>
          </div>
        )}

        {/* Video Player */}
        {selectedVideo && (
          <div className="relative">
            <video
              ref={videoRef}
              className="w-full h-auto max-h-[80vh] object-fill object-center sm:hidden"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              src={selectedVideo.file_url}
              onClick={togglePlay}
              onEnded={handleVideoEnd}
            />
            <video
              className=" hidden w-full h-auto max-h-[80vh] object-fill object-center sm:block"
              controls
              src={selectedVideo.file_url}
            />

            {/* Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 py-4 px-10 bg-gradient-to-b from-transparent to-black space-y-4 sm:px-4 sm:space-y-3 sm:hidden">
              {/* Header */}
              <div className="flex justify-between items-end  md:hidden">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-medium text-start lg:text-xl ">
                    {selectedVideo.content_title}
                  </DialogTitle>
                  {/* <p className="text-[16px] text-gray-300 text-start">
                    by {video.author.name || "admin"}
                  </p> */}
                </DialogHeader>
                <span className="text-sm text-white text-end">
                  {formatTime(currentTime)} / {formatTime(duration || 0)}
                </span>
              </div>

              {/* Progress Bar */}
              <Slider
                value={[currentTime]}
                min={0}
                max={duration || 100}
                step={0.1}
                onValueChange={handleSeek}
                className="h-[2px]"
              />

              {/* Controls */}
              <div className="flex justify-between items-center gap-3  sm:items-start">
                {/* Left Controls */}
                <div className="flex items-center gap-2 sm:gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                    onClick={togglePlay}
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5" />
                    )}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                    onClick={skipBackward}
                  >
                    <RotateCcw className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                    onClick={skipForward}
                  >
                    <RotateCw className="h-5 w-5" />
                  </Button>
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-2 sm:gap-1 sm:flex-wrap">
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/20 rounded-full"
                      onClick={toggleMute}
                      onMouseEnter={() => setShowVolumeSlider(true)}
                      onMouseLeave={() => setShowVolumeSlider(false)}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-5 w-5" />
                      ) : (
                        <Volume2 className="h-5 w-5" />
                      )}
                    </Button>

                    {/* Volume Slider */}
                    {showVolumeSlider && (
                      <div
                        className="absolute bottom-full left-0 mb-2 p-2 bg-black/80 rounded-md w-24"
                        onMouseEnter={() => setShowVolumeSlider(true)}
                        onMouseLeave={() => setShowVolumeSlider(false)}
                      >
                        <Slider
                          value={[isMuted ? 0 : volume]}
                          min={0}
                          max={1}
                          step={0.01}
                          onValueChange={handleVolumeChange}
                        />
                      </div>
                    )}
                  </div>

                  <button className="p-2 rounded-full hover:bg-white/10">
                    <MessageCircle size={20} />
                  </button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                    onClick={enterFullscreen}
                  >
                    <Maximize className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/20 rounded-full"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default VideoModal;
