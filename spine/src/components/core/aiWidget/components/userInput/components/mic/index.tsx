import { useState, useEffect, useRef } from "react";

//UI Components
import { Button } from "@/components/ui/button";

//Icons
import { Mic as MicIcon } from "lucide-react";

//Types
import { MicProps } from "./types";

//Redux
import { setSpeechToText } from "@/redux/slice/state/ai/aiSlice";
import { useDispatch } from "react-redux";

const Mic = ({ onTextResult }: MicProps) => {
  const [isListening, setIsListening] = useState(false); // Mic status state
  const recognitionRef = useRef<any>(null); // Stores SpeechRecognition instance
  const dispatch = useDispatch();

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const lastResult = event.results[event.results.length - 1];
      const transcript = lastResult[0].transcript.trim();
      dispatch(setSpeechToText(transcript)); // Update Redux with speech input
      if (onTextResult) {
        onTextResult(transcript); // Optional callback with result
      }
    };

    recognitionRef.current = recognition; // Cache instance
  }, [onTextResult, dispatch]);

  const handleMicClick = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }

    setIsListening(!isListening); // Toggle listening state
  };

  return (
    <Button
      variant={isListening ? "destructive" : "ghost"}
      onClick={handleMicClick}
      className="relative "
    >
      <MicIcon
        size={32}
        className={`text-secondary-foreground ${
          isListening ? "animate-pulse text-white" : ""
        }`}
      />
      {isListening && (
        <span className="absolute -top-2 -right-2 h-3 w-3 rounded-full bg-primary animate-ping" />
      )}
    </Button>
  );
};

export default Mic;
