import { useLocation } from "react-router-dom";
import AggregateAndAssemblyList from "../../components/aggregateAndAssemblyList";
import {
  usePostPartsAdvanceSearchAggregateListMutation,
  usePostPartsAggregateSearchMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const PartsAggregate = () => {
  const [aggregateData, setAggregateData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();
  const { requestBody, from } = location.state || {};

  const [postPartsAdvanceSearchAggregateList] =
    usePostPartsAdvanceSearchAggregateListMutation();
  const [postPartsAggregateSearch] = usePostPartsAggregateSearchMutation();

  useEffect(() => {
    if (!requestBody) {
      toast.error("No search criteria found");
      return;
    }

    const fetchData = async () => {
      setIsLoading(true);

      try {
        const isAdvanceSearch = from === "/parts/advance-search-result";
        const apiCall = isAdvanceSearch
          ? postPartsAdvanceSearchAggregateList
          : postPartsAggregateSearch;

        const response = await apiCall(requestBody).unwrap();
        setAggregateData(response?.data || []);
      } catch (error) {
        toast.error("Failed to fetch aggregates");
        setAggregateData([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [from, requestBody]);

  useEffect(() => {
    localStorage.removeItem("secondValue");
    localStorage.removeItem("thirdValue");
  }, []);

  return (
    <AggregateAndAssemblyList apiData={aggregateData} isLoading={isLoading} />
  );
};

export default PartsAggregate;
