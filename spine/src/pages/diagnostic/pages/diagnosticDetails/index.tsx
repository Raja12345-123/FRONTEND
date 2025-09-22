//Routing
import { useParams } from "react-router";

//Global Components
import ApiLoader from "@/components/core/loader/apiLoader";

//Components
import DTCDetail from "./components/dtcDetails";
import TabList from "./components/tabList";
import Circuit from "./components/circuit";
import Inspection from "./components/inspection";

//Redux
import { useGetDiagnosticDetailsQuery } from "@/redux/slice/api/diagnostic/diagnosticApiSlice";

const DiagnosticDetails = () => {
  const params = useParams();
  const id = params.id || "";

  // Fetch diagnostic details, skip if no ID
  const {
    data: diagnosticDetailsData,
    isLoading,
    isError,
  } = useGetDiagnosticDetailsQuery(id, {
    skip: !id,
  });

  // Handle invalid ID case
  if (!id) return <div className="text-primary">Invalid diagnostic ID</div>;

  // Loading state
  if (isLoading) return <ApiLoader size={20} color="text-primary" />;

  // Error or no data
  if (isError || !diagnosticDetailsData) {
    return <div className="text-primary">Failed to load diagnostic data.</div>;
  }

  // Extract assets from data
  const dtcAssets = {
    circuit_image_path: diagnosticDetailsData.circuit_image_path,
    sensor_image_path: diagnosticDetailsData.sensor_image_path,
    video_link: diagnosticDetailsData.video_link,
  };

  // Extract detailed info
  const dtcDetails = {
    id: diagnosticDetailsData.id,
    dtc_code: diagnosticDetailsData.dtc_code,
    component: diagnosticDetailsData.component,
    control_unit: diagnosticDetailsData.control_unit,
    description: diagnosticDetailsData.description,
    location: diagnosticDetailsData.location,
    error_occuring_condition: diagnosticDetailsData.error_occuring_condition,
    effect_on_the_vehicle: diagnosticDetailsData.effect_on_the_vehicle,
    probable_causes: diagnosticDetailsData.probable_causes,
    steps_to_be_followed: diagnosticDetailsData.steps_to_be_followed,
  };

  return (
    <main className="flex items-start justify-between gap-6 w-full lg:flex-col">
      <div className="flex flex-col items-start gap-12 mt-3 lg:mt-0 w-[70%] lg:w-[100%] lg:gap-8">
        <DTCDetail dtcDetails={dtcDetails} />
        {/* Diagnostic trouble code details */}
        <Circuit /> {/* Circuit diagram */}
        <Inspection /> {/*Inspection instructions */}
      </div>
      <TabList dtcAssets={dtcAssets} /> {/*Media tabs: images, video*/}
    </main>
  );
};

export default DiagnosticDetails;
