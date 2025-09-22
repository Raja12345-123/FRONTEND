import { useEffect, useState } from "react";

//Components
import Tab1 from "./component/tab1";
import Tab2 from "./component/tab2";

//Types
import { SearchTab, SearchTabContent } from "../../types";

//Redux
import { useDispatch } from "react-redux";
import { setAdvanceSearchCount } from "@/redux/slice/state/parts/partsSlice";

const Search = () => {
  const [activeTab, setActiveTab] = useState<string>("tab1");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setAdvanceSearchCount(0));
    localStorage.removeItem("value");
    localStorage.removeItem("secondValue");
    localStorage.removeItem("thirdValue");
  }, []);

  const tabs: SearchTab[] = [
    { id: "tab1", label: "Parts Catalogue" },
    { id: "tab2", label: "Shop Manual" },
  ];

  const tabContent: SearchTabContent = {
    tab1: <Tab1 />,
    tab2: <Tab2 />,
  };

  return (
    <main className="w-full max-w-[calc(100%-9rem)] mx-auto shadow-md rounded-2xl bg-white relative top-[-80px] sm:max-w-[95%] sm:top-[-40px]">
      {/* Tabs header */}
      <div className="flex flex-wrap border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`py-2.5 px-4 font-bold cursor-pointer ${
              activeTab === tab.id
                ? "border-b-3 border-primary text-primary"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-4">{tabContent[activeTab]}</div>
    </main>
  );
};

export default Search;
