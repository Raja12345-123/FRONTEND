import { useEffect, useState } from "react";

//Assets
import sensorImg1 from "@/assets/images/sensorImage.png";
import sensorImg2 from "@/assets/images/sensorImage2.png";
import circuitImg from "@/assets/images/circuitImg.png";
import diagnosticVideo from "@/assets/videos/diagnosticVideo.mp4";

//Global Components
import GlobalTabs from "@/components/core/tabs";

//Types
interface DtcAssetsProps {
  circuit_image_path: string;
  sensor_image_path: string;
  video_link: string;
}

interface Tab {
  value: string;
  title: string;
}

interface TabItem {
  value: string;
  content: React.ReactNode;
}

const TabList = ({ dtcAssets }: { dtcAssets: DtcAssetsProps }) => {
  console.log(dtcAssets);

  // Allowed tab keys
  const allowedTabs = ["sensorImages", "circuitImages", "videos"];

  // Tabs header data
  const tabsHeader: Tab[] = [
    { value: "sensorImages", title: "Sensor Images" },
    { value: "circuitImages", title: "Circuit Images" },
    { value: "videos", title: "Videos" },
  ];

  // Tabs content for each tab
  const tabsContent: TabItem[] = [
    {
      value: "sensorImages",
      content: (
        <div className="overflow-y-auto h-[55dvh] lg:h-auto w-full flex flex-col gap-6 md:gap-4">
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-medium">Sensor location</h3>
            <img src={sensorImg1} alt="" className="w-full" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-medium">Sensor View</h3>
            <img src={sensorImg2} alt="" className="w-full" />
          </div>
        </div>
      ),
    },
    {
      value: "circuitImages",
      content: (
        <div className="overflow-y-auto h-[55dvh] lg:h-auto w-full">
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-medium">Circuit diagram</h3>
            <img src={circuitImg} alt="" className="w-full" />
          </div>
        </div>
      ),
    },
    {
      value: "videos",
      content: (
        <div className="overflow-y-auto h-[55dvh] lg:h-auto  w-full">
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-medium">
              How to solve this diagnostic?
            </h3>
            <video
              src={diagnosticVideo}
              controls
              className="w-full rounded-lg"
            />
          </div>
        </div>
      ),
    },
  ];

  // Selected tab state with localStorage sync
  const [selectedTab, setSelectedTab] = useState<string>(() => {
    return localStorage.getItem("selectedTab") ?? "sensorImages";
  });

  useEffect(() => {
    if (!allowedTabs.includes(selectedTab)) {
      setSelectedTab("sensorImages");
    }
    localStorage.setItem("selectedTab", selectedTab);
  }, [selectedTab]);

  return (
    <div className="w-[34%] lg:w-[70%] md:w-[100%] border-1 p-4 rounded-xl">
      <GlobalTabs
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        tabsHeader={tabsHeader}
        tabsContent={tabsContent}
        headerWidth="w-full"
      />
    </div>
  );
};

export default TabList;
