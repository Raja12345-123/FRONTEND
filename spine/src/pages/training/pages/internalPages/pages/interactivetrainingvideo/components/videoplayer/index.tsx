// import { useEffect } from "react";

// //Icons
// import {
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

// //UI Components
// import { Button } from "@/components/ui/button";
// import { Slider } from "@/components/ui/slider";

// //Hooks
// import { useVideoPlayer } from "@/hooks/useVideoPlayer";

// //Types
// interface VideoDetails {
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
// interface VideoPlayerProps {
//   videoDetails?: VideoDetails;
//   isLoading: boolean;
// }

// const VideoPlayer = ({ videoDetails }: VideoPlayerProps) => {
//   const {
//     videoRef,
//     volume,
//     duration,
//     currentTime,
//     isPlaying,
//     showVolumeSlider,
//     isMuted,
//     formatTime,
//     setShowVolumeSlider,
//     togglePlay,
//     toggleMute,
//     handleVolumeChange,
//     handleSeek,
//     skipBackward,
//     skipForward,
//     enterFullscreen,
//     handleTimeUpdate,
//     handleVideoEnd,
//     setDuration,
//   } = useVideoPlayer();

//   useEffect(() => {
//     if (!videoRef.current) return;
//     setDuration(videoRef.current.duration);
//   });

//   return (
//     <div className="w-full relative ">
//       <video
//         ref={videoRef}
//         className="w-full object-contain"
//         onTimeUpdate={handleTimeUpdate}
//         src={videoDetails?.videoUrl}
//         onClick={togglePlay}
//         onEnded={handleVideoEnd}
//       />

//       <div className="absolute bottom-0 left-0 right-0 py-4 px-10 bg-gradient-to-b space-y-4 to-transparent">
//         <div className="flex justify-between items-end  ">
//           <div>
//             <div className="text-2xl font-medium text-white">
//               {videoDetails?.title}
//             </div>

//             <p className="text-[16px] font-normal text-gray-300">
//               by {videoDetails?.author.name || "admin"}
//             </p>
//           </div>
//           <span className="text-sm text-white">
//             {formatTime(currentTime)} / {formatTime(duration || 0)}
//           </span>
//         </div>
//         {/* Progress bar */}
//         <Slider
//           value={[currentTime]}
//           min={0}
//           max={duration || 100}
//           step={0.1}
//           onValueChange={handleSeek}
//           className="h-[2px]"
//         />

//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="text-white hover:bg-white/20 rounded-full"
//               onClick={togglePlay}
//             >
//               {isPlaying ? (
//                 <Pause className="h-5 w-5" />
//               ) : (
//                 <Play className="h-5 w-5" />
//               )}
//             </Button>

//             <Button
//               variant="ghost"
//               size="icon"
//               className="text-white hover:bg-white/20 rounded-full"
//               onClick={skipBackward}
//             >
//               <RotateCcw className="h-5 w-5" />
//             </Button>

//             <Button
//               variant="ghost"
//               size="icon"
//               className="text-white hover:bg-white/20 rounded-full"
//               onClick={skipForward}
//             >
//               <RotateCw className="h-5 w-5" />
//             </Button>
//           </div>

//           <div className="flex items-center gap-2">
//             <div className="relative">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-white hover:bg-white/20 rounded-full"
//                 onClick={toggleMute}
//                 onMouseEnter={() => setShowVolumeSlider(true)}
//                 onMouseLeave={() => setShowVolumeSlider(false)}
//               >
//                 {isMuted || volume === 0 ? (
//                   <VolumeX className="h-5 w-5" />
//                 ) : (
//                   <Volume2 className="h-5 w-5" />
//                 )}
//               </Button>

//               {showVolumeSlider && (
//                 <div
//                   className="absolute bottom-full left-0 mb-2 p-2 bg-black/80 rounded-md w-24"
//                   onMouseEnter={() => setShowVolumeSlider(true)}
//                   onMouseLeave={() => setShowVolumeSlider(false)}
//                 >
//                   <Slider
//                     value={[isMuted ? 0 : volume]}
//                     min={0}
//                     max={1}
//                     step={0.01}
//                     onValueChange={handleVolumeChange}
//                   />
//                 </div>
//               )}
//             </div>
//             <button className="p-2 rounded-full hover:bg-white/20">
//               <MessageCircle className="text-white" size={20} />
//             </button>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="text-white hover:bg-white/20 rounded-full"
//               onClick={enterFullscreen}
//             >
//               <Maximize className="h-5 w-5" />
//             </Button>

//             <Button
//               variant="ghost"
//               size="icon"
//               className="text-white hover:bg-white/20 rounded-full"
//             >
//               <MoreVertical className="h-5 w-5" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoPlayer;

import { useEffect } from "react";

//Icons
import {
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

//UI Components
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

//Hooks
import { useVideoPlayer } from "@/hooks/useVideoPlayer";

//Types
// interface VideoDetails {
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
// interface VideoPlayerProps {
//   videoDetails?: VideoDetails;
//   isLoading: boolean;
// }

const VideoPlayer = ({ videoDetails }: any) => {
  const {
    videoRef,
    volume,
    duration,
    currentTime,
    isPlaying,
    showVolumeSlider,
    isMuted,
    formatTime,
    setShowVolumeSlider,
    togglePlay,
    toggleMute,
    handleVolumeChange,
    handleSeek,
    skipBackward,
    skipForward,
    enterFullscreen,
    handleTimeUpdate,
    handleVideoEnd,
    setCurrentTime,
    setIsPlaying,
  } = useVideoPlayer();

  useEffect(() => {
    if (videoRef.current && videoDetails) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(false);
    }
  }, [videoDetails]);

  return (
    <div className="w-full h-full  relative bg-black">
      <video
        ref={videoRef}
        className="w-full h-full  object-contain sm:hidden"
        onTimeUpdate={handleTimeUpdate}
        src={videoDetails?.file_url}
        onClick={togglePlay}
        onEnded={handleVideoEnd}
      />
      <video
        className="hidden w-full h-full  object-contain sm:block"
        controls
        src={videoDetails?.videoUrl}
      />

      <div className="absolute bottom-0 left-0 right-0 py-4 px-10 bg-gradient-to-b from-transparent via-black/70 to-black space-y-4 md:space-y-3 sm:space-y-1md:px-6 sm:px-4 sm:py-3 sm:hidden">
        {/* Title and time */}
        <div className="flex justify-between  gap-2 sm:hidden">
          <div>
            <div className="text-2xl font-medium text-white md:text-xl sm:text-xs">
              {videoDetails?.content_title}
            </div>
            <p className="text-base font-normal text-gray-300 lg:text-xl sm:text-xs">
              by {videoDetails?.author?.name || "admin"}
            </p>
          </div>
          <span className="text-sm text-white lg:text-xs">
            {formatTime(currentTime)} / {formatTime(duration || 0)}
          </span>
        </div>

        {/* Progress bar */}
        <Slider
          value={[currentTime]}
          min={0}
          max={duration || 100}
          step={0.1}
          onValueChange={handleSeek}
          className="h-[2px] sm:h-[1px]"
        />

        {/* Controls */}
        <div className="flex items-center justify-between  gap-3">
          {/* Left Controls */}
          <div className="flex items-center gap-2 sm:gap-1">
            {/* Play/Pause */}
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

            {/* Backward */}
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
              onClick={skipBackward}
            >
              <RotateCcw className="h-5 w-5" />
            </Button>

            {/* Forward */}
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
          <div className="flex items-center gap-2 sm:gap-1">
            {/* Volume */}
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

            {/* Comment */}
            <button className="p-2 rounded-full hover:bg-white/20">
              <MessageCircle className="text-white" size={20} />
            </button>

            {/* Fullscreen */}
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
              onClick={enterFullscreen}
            >
              <Maximize className="h-5 w-5" />
            </Button>

            {/* More */}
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
  );
};

export default VideoPlayer;
