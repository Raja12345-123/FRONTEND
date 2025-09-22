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

const Inspection = () => {
  // Tabs header data
  const tabsHeader: Tab[] = [
    { value: "electrical", title: "Visual - Electrical" },
    { value: "mechanical", title: "Visual Mechanical" },
  ];

  // Tabs content data for each tab
  const tabsContent: TabItem[] = [
    {
      value: "electrical",
      content: (
        <div className="flex flex-col gap-4 md:gap-3 md:w-full">
          {/* Step 1 */}
          <div className="flex ">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 01 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Check that the connectors are properly connected and locked into
              position
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 02 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Disconnect and check the component connector
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 03 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Inspect pins and terminals for oxidations or corrosion
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 04 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Ensure that the pins and terminals are locked into the connectors
              and that they are not pushed back out of the sockets
            </div>
          </div>

          {/* Step 5 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 05 :
            </div>
            <div className="text-md text-gray-700w-[90%] sm:w-[80%]">
              Check the pins and terminal are not damaged (which can cause poor
              connection)
            </div>
          </div>
        </div>
      ),
    },

    {
      value: "mechanical",
      content: (
        <div className="flex flex-col gap-4 md:gap-3">
          {/* Step 6 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 06 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Check that the connectors are properly connected and locked into
              position
            </div>
          </div>

          {/* Step 7 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 07 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Disconnect and check the component connector
            </div>
          </div>

          {/* Step 8 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 08 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Inspect pins and terminals for oxidations or corrosion
            </div>
          </div>

          {/* Step 9 */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 09 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Ensure that the pins and terminals are locked into the connectors
              and that they are not pushed back out of the sockets
            </div>
          </div>

          {/* Step 10  */}
          <div className="flex">
            <div className="text-md font-medium w-[10%] sm:w-[25%]">
              Step 10 :
            </div>
            <div className="text-md text-gray-700 w-[90%] sm:w-[80%]">
              Check the pins and terminal are not damaged (which can cause poor
              connection)
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="text-xl font-medium">General Inspection</div>

      {/* Render tabs with headers and content */}
      <GlobalTabs
        defaultTab="electrical"
        tabsHeader={tabsHeader}
        tabsContent={tabsContent}
      />

      <div>
        <div className="text-xl font-medium">
          Inspection using Fault code status check
        </div>
        <div className="space-y-3 mt-5 ">
          <ol className="list-decimal space-y-4 pl-5">
            <li className="text-md">
              If there is a Short circuit DTC in the ECU, to identify whether
              the fault is in wiring harness or the sensor, disconnect the
              component connector (creating open circuit) and re-read fault code
              status to see if status changes (where applicable).
              <ul className="list-disc pl-6 mt-2 space-y-1 text-md">
                <li>
                  If the fault code changes i.e. open circuit DTC occurs, issue
                  is with the internal circuit of the component
                </li>
                <li>
                  If the fault code does not change, issue is with the wiring
                  harness
                </li>
              </ul>
            </li>
            <li className="text-md">
              If there is a Short circuit DTC in the ECU, to identify whether
              the fault is in wiring harness or the sensor, disconnect the
              component connector (creating open circuit) and re-read fault code
              status to see if status changes (where applicable).
              <ul className="list-disc pl-6 mt-2 space-y-1 text-md">
                <li>
                  If the fault code changes i.e. open circuit DTC occurs, issue
                  is with the internal circuit of the component
                </li>
                <li>
                  If the fault code does not change, issue is with the wiring
                  harness
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Inspection;
