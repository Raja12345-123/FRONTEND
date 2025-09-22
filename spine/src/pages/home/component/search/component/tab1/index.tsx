import { useEffect, useState } from "react";

//Components
import Advance from "./component/advance";
import Aggregate from "./component/aggregate";
import Graphical from "./component/graphical";
import Collision from "./component/collision";

//Global Components
import GlobalTabs from "@/components/core/tabs";

//Types
interface Tab {
  value: string;
  title: string;
}

interface TabItem {
  value: string;
  content: React.ReactNode;
}

const Tab1 = () => {
  // Tab headers
  const tabsHeader: Tab[] = [
    { value: "advance", title: "Advanced Search" },
    { value: "aggregate", title: "Aggregate Search" },
    { value: "graphical", title: "Graphical Search" },
    { value: "collision", title: "Collision Search" },
  ];

  // Tab content
  const tabsContent: TabItem[] = [
    { value: "advance", content: <Advance /> },
    { value: "aggregate", content: <Aggregate /> },
    { value: "graphical", content: <Graphical /> },
    { value: "collision", content: <Collision /> },
  ];

  // Allowed tabs for validation
  const allowedTabs = ["advance", "aggregate", "graphical", "collision"];
  const [selectedTab, setSelectedTab] = useState<string>(() => {
    return localStorage.getItem("selectedTab") ?? "advance";
  });

  useEffect(() => {
    if (!allowedTabs.includes(selectedTab)) {
      setSelectedTab("advance");
    }
    localStorage.setItem("selectedTab", selectedTab);
  }, [selectedTab]);

  return (
    <GlobalTabs
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      tabsHeader={tabsHeader}
      tabsContent={tabsContent}
    />
  );
};

export default Tab1;
