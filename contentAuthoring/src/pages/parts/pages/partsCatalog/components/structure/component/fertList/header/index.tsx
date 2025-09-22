import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  // setBomData,
  // setSelectedBomAttribute,
  // setStructureAttributesData,
  // setBomAttributesData,
  setPartsReset,
} from "@/redux/slice/state/parts/partsSlice";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

// In your Header component
interface HeaderProps {
  onTabChange: (tab: string) => void;
}

const Header = ({ onTabChange }: HeaderProps) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState<string>("fertList");

  useEffect(() => {
    const savedTab = localStorage.getItem("structureTab");
    if (!savedTab) {
      localStorage.setItem("structureTab", "fertList");
      setActiveTab("fertList");
    } else {
      setActiveTab(savedTab);
    }
  }, []);

  const handleTabChange = (value: string) => {
    dispatch(setPartsReset());

    localStorage.setItem("structureTab", value);
    setActiveTab(value);
    onTabChange(value);
  };

  return (
    <div className="p-5 w-full flex justify-between items-center group">
      <h1 className="text-lg font-bold text-secondary">
        Parts Catalog Structure
      </h1>
      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList className="p-1 bg-white border-1 border-gray-200 rounded-md">
          <TabsTrigger
            value="fertList"
            className="p-0 px-2 cursor-pointer text-xs font-bold rounded-sm text-gray-600 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            Fert list
          </TabsTrigger>
          <TabsTrigger
            value="ubom"
            className="p-0 px-2 cursor-pointer text-xs font-bold rounded-sm text-gray-600 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            UBOM
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default Header;
