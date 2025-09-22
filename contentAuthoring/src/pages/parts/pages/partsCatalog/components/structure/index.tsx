import { useEffect } from "react";

import Division from "./component/fertList/levels/division";
import Header from "./component/fertList/header";
import Ubom from "./component/ubom";

//Redux
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import { setStructureTab } from "@/redux/slice/state/parts/partsSlice";

const Structure = () => {
  const { structureTab } = useSelector((state: RootState) => state.parts);
  const dispatch = useDispatch();

  // Update state when localStorage changes (optional, for initialization)
  useEffect(() => {
    const savedTab = localStorage.getItem("structureTab");
    if (savedTab) {
      dispatch(setStructureTab(savedTab));
    }
  }, []);

  // ADD THIS MISSING FUNCTION
  const handleTabChange = (newTab: string) => {
    dispatch(setStructureTab(newTab));
  };

  return (
    <div className={`h-full flex flex-col border`}>
      <div className="sticky top-0 z-8 h-12 border-b flex items-center">
        {/* ADD THE MISSING PROP */}
        <Header onTabChange={handleTabChange} />
      </div>
      <div className="h-[85%] overflow-y-auto">
        <div className="px-8 py-2 h-full w-full overflow-y-auto">
          {structureTab === "ubom" ? <Ubom /> : <Division />}
        </div>
      </div>
    </div>
  );
};

export default Structure;
