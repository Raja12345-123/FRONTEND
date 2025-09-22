// UI Component
import { Input } from "@/components/ui/input";

// Icons
import { Search } from "lucide-react";

// Redux
import { useDispatch } from "react-redux";
import Topics from "../topics";
import { setSearchTerm } from "@/redux/slice/state/training/trainingSlice";
import { useState } from "react";

const TrainingSearchComponent = () => {
  const dispatch = useDispatch();

  // Local state for input value
  const [inputValue, setInputValue] = useState("");

  // Update input value on change
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <div className="relative h-full flex space-x-2">
      {/* Topic List */}
      <Topics setInputValue={setInputValue} />
      {/* Search input */}
      <Input
        className="h-12 w-80 border border-gray-400 shadow-sm md:w-full"
        placeholder="Search"
        value={inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e)}
      />
      {/* Search icon */}
      <Search className="text-primary absolute top-[45%] translate-y-[-50%] right-5 z-5" />
    </div>
  );
};

export default TrainingSearchComponent;
