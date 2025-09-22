//Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const Result = () => {
  const { advanceSearchCount } = useSelector((state: RootState) => state.parts);
  return (
    <div>
      {/* Static result count */}
      <p className="text-gray-600 text-sm sm:text-xs">
        <span>{advanceSearchCount}</span> search{" "}
        {advanceSearchCount < 2 ? "result" : "results"} found
      </p>
    </div>
  );
};

export default Result;
