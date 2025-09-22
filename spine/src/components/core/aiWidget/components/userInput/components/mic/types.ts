declare global {
  interface Window {
    webkitSpeechRecognition: any;
  }
}

export interface MicProps {
  onTextResult?: (text: string) => void;
}
