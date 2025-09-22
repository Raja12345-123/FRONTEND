import { useEffect } from "react";

// UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

// Icons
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

// Hooks
import { useVideoPlayer } from "@/hooks/useVideoPlayer";

const VideoModal = ({ video, isOpen, setSelectedVideo }: any) => {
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

  // Reset video when modal opens with a new video
  useEffect(() => {
    if (isOpen && videoRef.current && video) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      setIsPlaying(false);
    }
  }, [isOpen, video]);

  const handelCloseModal = () => {
    setSelectedVideo(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handelCloseModal}>
      <DialogContent
        className="w-[60dvw] sm:w-[90vw] p-0 overflow-hidden bg-black text-white rounded-[20px] border-none 
        [&>button]:size-10 [&>button]:bg-black [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full"
      >
        {/* Loading / Error state - placeholders */}
        {!video && (
          <div className="flex items-center justify-center h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        )}

        {/* Video Player */}
        {video && (
          <div className="relative">
            {/* Mobile Video (custom controls) */}
            <video
              ref={videoRef}
              className="w-full h-auto max-h-[80vh] object-fill sm:hidden"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleVideoEnd}
              onClick={togglePlay}
              src={video.file_url}
            />

            {/* Desktop Video (native controls) */}
            <video
              className="hidden sm:block w-full h-auto max-h-[80vh] object-fill"
              controls
              src={video.file_url}
            />

            {/* Controls (for mobile) */}
            <div className="absolute bottom-0 left-0 right-0 py-4 px-6 bg-gradient-to-b from-transparent to-black space-y-4 sm:hidden">
              {/* Title & Time */}
              <div className="flex justify-between items-end">
                <DialogHeader>
                  <DialogTitle className="text-xl font-medium">
                    {video.content_title}
                  </DialogTitle>
                </DialogHeader>
                <span className="text-sm">
                  {formatTime(currentTime)} / {formatTime(duration || 0)}
                </span>
              </div>

              {/* Seek Bar */}
              <Slider
                value={[currentTime]}
                min={0}
                max={duration || 100}
                step={0.1}
                onValueChange={handleSeek}
                className="h-[2px]"
              />

              {/* Controls */}
              <div className="flex justify-between items-center">
                {/* Left */}
                <div className="flex items-center gap-2">
                  <Button onClick={togglePlay} variant="ghost" size="icon">
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </Button>
                  <Button onClick={skipBackward} variant="ghost" size="icon">
                    <RotateCcw size={20} />
                  </Button>
                  <Button onClick={skipForward} variant="ghost" size="icon">
                    <RotateCw size={20} />
                  </Button>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2 relative">
                  {/* Volume Button */}
                  <Button
                    onClick={toggleMute}
                    onMouseEnter={() => setShowVolumeSlider(true)}
                    onMouseLeave={() => setShowVolumeSlider(false)}
                    variant="ghost"
                    size="icon"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX size={20} />
                    ) : (
                      <Volume2 size={20} />
                    )}
                  </Button>

                  {/* Volume Slider */}
                  {showVolumeSlider && (
                    <div
                      className="absolute bottom-full left-0 mb-2 bg-black/80 p-2 rounded w-24"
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

                  <Button variant="ghost" size="icon">
                    <MessageCircle size={20} />
                  </Button>
                  <Button onClick={enterFullscreen} variant="ghost" size="icon">
                    <Maximize size={20} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical size={20} />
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
