//Types
interface DTCDetailsProps {
  id: number;
  dtc_code: string;
  component: string;
  control_unit: string;
  description: string;
  location: string;
  error_occuring_condition: string;
  effect_on_the_vehicle: string;
  probable_causes: string;
  steps_to_be_followed: string;
}

const DTCDetail = ({ dtcDetails }: { dtcDetails: DTCDetailsProps }) => {
  return (
    <div className="flex flex-col gap-15 w-full lg:gap-8">
      {/* Header with component and DTC code */}
      <div className="flex flex-col gap-8 lg:gap-6">
        <div className="text-3xl font-semibold">
          {dtcDetails.component} ({dtcDetails.dtc_code})
        </div>

        {/* Two column details: labels and values */}
        <div className="flex flex-col gap-5 w-[50%] lg:w-[100%]">
          {/* Row 1 */}
          <div className="flex gap-5">
            <div className="text-md font-medium w-1/2 sm:w-[41%]">
              Location :
            </div>
            <div className="text-md text-gray-700 w-1/2">
              {dtcDetails.location}
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex gap-5">
            <div className="text-md font-medium w-1/2 sm:w-[41%]">
              Error Occurring Condition :
            </div>
            <div className="text-md text-gray-700 w-1/2">
              {dtcDetails.error_occuring_condition}
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex gap-5">
            <div className="text-md font-medium w-1/2 sm:w-[41%]">
              Effect on the vehicle :
            </div>
            <ol className="list-decimal list-inside text-md text-gray-700 w-1/2">
              <li>{dtcDetails.effect_on_the_vehicle}</li>
            </ol>
          </div>

          {/* Row 4 */}
          <div className="flex gap-5">
            <div className="text-md font-medium w-1/2 sm:w-[41%]">
              Probable Causes :
            </div>
            <ol className="list-decimal list-inside text-md text-gray-700 w-1/2">
              <li>{dtcDetails.probable_causes}</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Steps section */}
      <div className="flex flex-col gap-5">
        <div className="text-xl font-medium">Steps to be Followed</div>
        <div className="flex gap-4">
          <div className="text-md font-medium">Step 1 :</div>
          <div className=" text-md text-gray-700">
            {dtcDetails.steps_to_be_followed}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DTCDetail;
