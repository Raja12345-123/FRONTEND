import { useEffect, useState } from "react";

//Global Components
import GlobalTabs from "@/components/core/tabs";

//Components
import Advance from "./components/advance";
import Aggregate from "./components/aggregate";
import Graphical from "./components/graphical";
import Collision from "./components/collision";

//Types
interface Tab {
  value: string;
  title: string;
}
interface TabItem {
  value: string;
  content: React.ReactNode;
}

//Redux
import { useDispatch } from "react-redux";
import { setAdvanceSearchCount } from "@/redux/slice/state/parts/partsSlice";
import PartsBreadcrumb from "../../internalPages/components/breadcrumb";

const PartsCatalog = () => {
  const dispatch = useDispatch();

  // Tab header definitions
  const tabsHeader: Tab[] = [
    { value: "advance", title: "Advanced Search" },
    { value: "aggregate", title: "Aggregate Search" },
    { value: "graphical", title: "Graphical Search" },
    { value: "collision", title: "Collision Search" },
  ];

  // Tab content mappings
  const tabsContent: TabItem[] = [
    { value: "advance", content: <Advance /> },
    { value: "aggregate", content: <Aggregate /> },
    { value: "graphical", content: <Graphical /> },
    { value: "collision", content: <Collision /> },
  ];

  const allowedTabs = ["advance", "aggregate", "graphical", "collision"];

  // Load initial tab from localStorage or default to 'advance'
  const [selectedTab, setSelectedTab] = useState<string>(() => {
    return localStorage.getItem("selectedTab") ?? "advance";
  });

  useEffect(() => {
    // Reset to 'advance' if invalid tab is found
    if (!allowedTabs.includes(selectedTab)) {
      setSelectedTab("advance");
    }
    // Persist tab state in localStorage
    localStorage.setItem("selectedTab", selectedTab);
  }, [selectedTab]);

  useEffect(() => {
    dispatch(setAdvanceSearchCount(0));
  }, []);
  return (
    <div className="px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4 py-7 lg:py-6 md:py-5 sm:py-4 flex flex-col gap-7 md:gap-4">
      <PartsBreadcrumb />
      <GlobalTabs
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        tabsHeader={tabsHeader}
        tabsContent={tabsContent}
      />
    </div>
  );
};

export default PartsCatalog;
