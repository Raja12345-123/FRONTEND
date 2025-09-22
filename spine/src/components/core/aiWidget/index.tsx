import { useState } from "react";

//Icons
import { WandSparkles, X } from "lucide-react";

//UI Components
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { DialogClose, DialogTitle } from "@radix-ui/react-dialog";

//Redux
import { useDispatch } from "react-redux";
import {
  setSpeechToText,
  setQuestion,
  setResponse,
  clearChatHistory,
} from "@/redux/slice/state/ai/aiSlice";

//Components
// import FilterButtons from "./components/filterButtons";
import UserInput from "./components/userInput";

const AiWidget = () => {
  const [open, setOpen] = useState(false); // Tracks dialog state
  const dispatch = useDispatch();

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);

    // Reset state when modal opens
    if (isOpen) {
      dispatch(setSpeechToText(""));
      dispatch(setQuestion(""));
      dispatch(setResponse(""));
      dispatch(clearChatHistory());
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="fixed bottom-10 right-10 md:bottom-5 md:right-5 z-50 w-12 h-12 sm:w-10 sm:h-10 shadow-lg hover:shadow-xl transition-shadow">
          <WandSparkles className="size-5" />
        </Button>
      </DialogTrigger>

      <DialogContent
        hideClose
        className="p-0 !max-w-[75vw] md:!max-w-[90vw] rounded-md overflow-hidden flex flex-col gap-2"
        onInteractOutside={(e) => e.preventDefault()} // Prevents accidental dialog close
      >
        <DialogTitle className="border-b p-4 md:p-3 flex justify-between items-center bg-accent">
          <h3 className="font-bold tracking-wide text-xl md:text-lg">
            SPINE AI Assist
          </h3>
          <DialogClose asChild className="cursor-pointer">
            <X className="w-10" />
          </DialogClose>
        </DialogTitle>

        <div className="p-4 md:p-3 sm:pt-0 flex flex-col gap-6 md:gap-4">
          <h3 className="font-semibold text-md">What can I help with?</h3>
          {/* <FilterButtons />  */}
          <UserInput /> {/* Renders chat input box */}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AiWidget;
