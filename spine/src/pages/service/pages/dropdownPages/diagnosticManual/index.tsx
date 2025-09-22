// //Global Components
// import Search from "@/components/core/search";

// //Redux
// import { usePostPartsAggregateSearchMutation } from "@/redux/slice/api/parts/partsApiSlice";

const DiagnosticManual = () => {
  // const [postPartsAggregateSearch] = usePostPartsAggregateSearchMutation(); //API Call

  return (
    <div className="flex flex-col justify-center items-center w-full gap-8">
      {/* Search with API and redirect */}
      {/* <Search
        api={postPartsAggregateSearch}
        navigationUrl="/diagnostic-manual/pdf"
      /> */}
    </div>
  );
};

export default DiagnosticManual;
