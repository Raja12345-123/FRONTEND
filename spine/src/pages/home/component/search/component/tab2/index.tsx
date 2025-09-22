import { useEffect, useState } from "react";

//Routing
// import { useNavigate, useLocation } from "react-router";

//Form
import { useForm } from "react-hook-form";

//UI Components
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Redux
// import { usePostPartsAggregateSearchMutation } from "@/redux/slice/api/parts/partsApiSlice";
import {
  useGetMarketQuery,
  useGetEmissionQuery,
  useGetModelQuery,
} from "@/redux/slice/api/global/globalApiSlice";

const Tab2 = () => {
  // const navigate = useNavigate();
  // const location = useLocation();

  // Get saved search data
  const searchSelectedRaw = localStorage.getItem("searchSelection");
  const searchSelectedData = searchSelectedRaw
    ? JSON.parse(searchSelectedRaw)
    : null;

  // Fetch markets
  const { data: marketData = [] } = useGetMarketQuery();

  // Initialize form with saved values
  const form = useForm({
    defaultValues: {
      select_market:
        searchSelectedData?.tab === "aggregate"
          ? String(searchSelectedData?.market?.id ?? "")
          : "",
      select_emission:
        searchSelectedData?.tab === "aggregate"
          ? String(searchSelectedData?.emission?.id ?? "")
          : "",
      select_model:
        searchSelectedData?.tab === "aggregate"
          ? String(searchSelectedData?.model?.id ?? "")
          : "",
    },
  });

  // Local state for market and emission
  const [marketId, setMarketId] = useState(form.getValues("select_market"));
  const [emissionId, setEmissionId] = useState(
    form.getValues("select_emission")
  );

  // Watch selected values
  const selectedMarketId = form.watch("select_market");
  const selectedEmissionId = form.watch("select_emission");

  // Prepare market param for emission query
  const marketIdParam =
    selectedMarketId === "all"
      ? marketData
          .map((m: any) => m.id)
          .filter(Boolean)
          .join(",")
      : selectedMarketId;

  // Fetch emissions
  const { data: emissionData = [] } = useGetEmissionQuery(marketIdParam, {
    skip:
      !marketIdParam || (selectedMarketId === "all" && marketData.length === 0),
  });

  // Prepare emission param for model query
  const emissionIdParam =
    selectedEmissionId === "all"
      ? emissionData
          .map((e: any) => e.id)
          .filter(Boolean)
          .join(",")
      : selectedEmissionId;

  // Fetch models
  const { data: modelData = [] } = useGetModelQuery(emissionIdParam, {
    skip:
      !emissionIdParam ||
      !selectedMarketId ||
      (selectedEmissionId === "all" && emissionData.length === 0),
  });

  // Mutation hook
  // const [postPartsAggregateSearch] = usePostPartsAggregateSearchMutation();

  // Reset emission and model on market change
  useEffect(() => {
    if (marketId && marketId !== selectedMarketId) {
      form.setValue("select_emission", "");
      form.setValue("select_model", "");
    }
    setMarketId(selectedMarketId);
  }, [selectedMarketId]);

  // Reset model on emission change
  useEffect(() => {
    if (emissionId && emissionId !== selectedEmissionId) {
      form.setValue("select_model", "");
    }
    setEmissionId(selectedEmissionId);
  }, [selectedEmissionId]);

  // Submit handler (API call commented out)
  const onSubmit = async (values: any) => {
    try {
      console.log(values);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex justify-between items-center gap-5 p-5 lg:flex-col"
      >
        <div className="grid grid-cols-3 items-end  gap-5 w-full lg:grid-cols-1  md:gap-4 ">
          {/* Market selector */}
          <FormField
            control={form.control}
            name="select_market"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Market</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                    <SelectValue placeholder="Select Market" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Markets</SelectLabel>
                      <SelectItem key="all" value="all">
                        All
                      </SelectItem>
                      {marketData.map((item: any) => (
                        <SelectItem key={item.id} value={String(item.id)}>
                          {item.market_place_name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          {/* Emission selector */}
          <FormField
            control={form.control}
            name="select_emission"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Emission</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={!selectedMarketId}
                >
                  <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                    <SelectValue placeholder="Select Emission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Emissions</SelectLabel>
                      <SelectItem key="all" value="all">
                        All
                      </SelectItem>
                      {emissionData.map((item: any) => (
                        <SelectItem key={item.id} value={String(item.id)}>
                          {item.emission_name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          {/* Model selector */}
          <FormField
            control={form.control}
            name="select_model"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Model</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={!selectedEmissionId}
                >
                  <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                    <SelectValue placeholder="Select Model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Models</SelectLabel>
                      <SelectItem key="all" value="all">
                        All
                      </SelectItem>
                      {modelData.map((item: any) => (
                        <SelectItem key={item.id} value={String(item.id)}>
                          {item.model_no}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          size={"lg"}
          className="mt-4 sm:w-full"
          disabled={
            !form.watch("select_market") ||
            !form.watch("select_emission") ||
            !form.watch("select_model")
          }
        >
          Search
        </Button>
      </form>
    </Form>
  );
};

export default Tab2;
