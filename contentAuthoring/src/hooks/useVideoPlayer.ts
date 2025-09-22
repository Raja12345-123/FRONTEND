import { useEffect, useRef, useState } from "react";

export const useVideoPlayer = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false); // play state
  const [currentTime, setCurrentTime] = useState(0); // current position
  const [duration, setDuration] = useState(0); // total video length
  const [isMuted, setIsMuted] = useState(false); // mute toggle
  const [volume, setVolume] = useState(1); // current volume
  const [showVolumeSlider, setShowVolumeSlider] = useState(false); // show/hide slider

  useEffect(() => {
    if (!videoRef.current) return;

    // update time when video progresses
    const updateTime = () => {
      if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
    };

    // update duration on metadata load
    const updateDuration = () => {
      if (videoRef.current) setDuration(videoRef.current.duration);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    const videoElement = videoRef.current;

    videoElement.addEventListener("timeupdate", updateTime);
    videoElement.addEventListener("durationchange", updateDuration);
    videoElement.addEventListener("play", handlePlay);
    videoElement.addEventListener("pause", handlePause);
    videoElement.addEventListener("ended", handleEnded);

    return () => {
      videoElement.removeEventListener("timeupdate", updateTime);
      videoElement.removeEventListener("durationchange", updateDuration);
      videoElement.removeEventListener("play", handlePlay);
      videoElement.removeEventListener("pause", handlePause);
      videoElement.removeEventListener("ended", handleEnded);
    };
  }, [videoRef]);

  // toggle play/pause

  const togglePlay = () => {
    if (!videoRef.current) return;
    isPlaying ? videoRef.current.pause() : videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  // toggle mute/unmute
  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // volume slider update
  const handleVolumeChange = (value: number[]) => {
    if (!videoRef.current) return;
    const newVolume = value[0];
    videoRef.current.volume = newVolume;
    setVolume(newVolume);
    if (newVolume === 0) {
      setIsMuted(true);
      videoRef.current.muted = true;
    } else if (isMuted) {
      setIsMuted(false);
      videoRef.current.muted = false;
    }
  };

  // seek to time
  const handleSeek = (value: number[]) => {
    if (!videoRef.current) return;
    const newTime = value[0];
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // -10s
  const skipBackward = () => {
    if (!videoRef.current) return;
    const newTime = Math.max(0, currentTime - 10);
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // +10s
  const skipForward = () => {
    if (!videoRef.current) return;
    const newTime = Math.min(duration, currentTime + 10);
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // fullscreen mode
  const enterFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleVideoEnd = () => {
    if (!videoRef.current) return;
    setCurrentTime(0);
    videoRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  // convert seconds to mm:ss
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return {
    videoRef,
    volume,
    currentTime,
    duration,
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
    setDuration,
  };
};
