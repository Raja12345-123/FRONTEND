//UI Components
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

//Components
import ThreeDArt from "./component/threeDArt/new";
import TwoDArt from "./component/twoDArt/new";

//Types
interface Tab {
  value: string;
  title: string;
}

interface TabItem {
  value: string;
  content: React.ReactNode;
}

const Canvas = ({
  glbUrl,
  svgUrl,
}: {
  glbUrl: string | undefined;
  svgUrl: string | undefined;
}) => {
  // Tab labels
  const tabs: Tab[] = [
    { value: "2d", title: "2D" },
    { value: "3d", title: "3D" },
  ];

  // Tab content views
  const tabsContent: TabItem[] = [
    {
      value: "2d",
      content: <TwoDArt svgUrl={svgUrl} />,
    },
    {
      value: "3d",
      content: <ThreeDArt glbUrl={glbUrl} />,
    },
  ];

  return (
    <Tabs defaultValue="2d" className="h-full relative">
      {/* Tab selectors */}
      <TabsList className="p-0.5 bg-white border-1 border-gray-200 absolute top-3 left-3 md:top-2 md:left-2 z-8 rounded-4xl">
        {tabs.map((tab, index) => (
          <TabsTrigger
            key={index}
            value={tab.value}
            className="p-0.5 px-5 cursor-pointer text-xs font-bold rounded-4xl text-gray-600 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            {tab.title}
          </TabsTrigger>
        ))}
      </TabsList>

      {/* Tab content panels */}
      {tabsContent.map((tab, index) => (
        <TabsContent
          key={index}
          value={tab.value}
          className="w-full h-full p-0 border-2 rounded-xl"
        >
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default Canvas;
