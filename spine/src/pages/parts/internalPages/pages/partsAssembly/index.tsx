//Components
import { useEffect, useState } from "react";
import AggregateAndAssemblyList from "../../components/aggregateAndAssemblyList";
import { useLocation } from "react-router-dom";
import { usePostPartsAssemblyListMutation } from "@/redux/slice/api/parts/partsApiSlice";
import toast from "react-hot-toast";

const PartsAssembly = () => {
  const [assemblyData, setAssemblyData] = useState([]);
  const [postPartsAssemblyList, { isLoading }] =
    usePostPartsAssemblyListMutation();

  const location = useLocation();
  const { aggregateRequestBody } = location.state || {};
  useEffect(() => {
    if (!aggregateRequestBody) {
      toast.error("No search criteria found");
      return;
    }
    const fetchData = async () => {
      try {
        const response = await postPartsAssemblyList(
          aggregateRequestBody
        ).unwrap();
        setAssemblyData(response?.data || []);
      } catch (error) {
        toast.error("Failed to fetch assemblies");
        setAssemblyData([]);
      }
    };

    fetchData();
  }, [aggregateRequestBody]);

  useEffect(() => {
    localStorage.removeItem("thirdValue");
  }, []);

  return (
    <AggregateAndAssemblyList apiData={assemblyData} isLoading={isLoading} />
  );
};

export default PartsAssembly;
