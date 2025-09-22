import { useState } from "react";

//UI Components
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

//Components
import PartsList from "../partsList";

const Selection = () => {
  const [open, setOpen] = useState(false); // Controls dialog open/close state

  return (
    // Floating control bar centered at the bottom of screen
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white w-1/2 flex justify-between items-center py-4 px-10 rounded-lg">
      <RadioGroup defaultValue="low" className="flex gap-6">
        {/* Priority level options using colored labels */}
        <div className="flex items-center gap-2">
          <RadioGroupItem
            value="low"
            id="low"
            className="border-gray-400 cursor-pointer"
          />
          <Label htmlFor="low" className="text-[#067FD6] text-md">
            Low
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem
            value="medium"
            id="medium"
            className="border-gray-400 cursor-pointer"
          />
          <Label htmlFor="medium" className="text-[#D68A06] text-md">
            Medium
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem
            value="high"
            id="high"
            className="border-gray-400 cursor-pointer"
          />
          <Label htmlFor="high" className="text-[#D60606] text-md">
            High
          </Label>
        </div>
      </RadioGroup>

      {/* Dialog to show parts table on button click */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="px-7">Show Parts</Button>
        </DialogTrigger>
        <DialogContent className="w-[80dvw] !max-w-none">
          <DialogHeader>
            <DialogTitle>List of Parts</DialogTitle>
          </DialogHeader>
          <PartsList /> {/* Reuses table component inside modal */}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Selection;
