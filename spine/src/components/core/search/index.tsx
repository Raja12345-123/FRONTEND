import { useEffect, useState } from "react";

//Routing
import { useLocation } from "react-router-dom";

//Form
import { useForm } from "react-hook-form";

//UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Types
import { SearchProps, TabName } from "./types";

//Utils
import { getTabScopedDefaults } from "./utils";

//Redux
import {
  useGetEmissionQuery,
  useGetMarketQuery,
  useGetModelQuery,
} from "@/redux/slice/api/global/globalApiSlice";
import {
  setCollisionSearchComponent,
  setGraphicalSearchComponent,
  setSearchAccordionValue,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const Search = ({ handleSubmit, shouldSubmit }: SearchProps) => {
  const location = useLocation();
  const dispatch = useDispatch();

  // Get selected accordion state from Redux
  const { searchAccordionValue } = useSelector(
    (state: RootState) => state.parts
  );

  // Get selected tab from localStorage
  const selectedTab = localStorage.getItem("selectedTab") as TabName | null;

  // Fetch list of markets
  const { data: marketData = [] } = useGetMarketQuery();

  // Initialize form with default values based on selected tab
  const form = useForm({
    defaultValues: getTabScopedDefaults(selectedTab ?? "aggregate"),
  });

  // Local state for tracking cascading resets
  const [marketId, setMarketId] = useState(form.getValues("select_market"));
  const [emissionId, setEmissionId] = useState(
    form.getValues("select_emission")
  );

  // Watch selected values from form
  const selectedMarketId = form.watch("select_market");
  const selectedEmissionId = form.watch("select_emission");

  // Prepare market query param (all IDs if "all" is selected)
  const marketIdParam =
    selectedMarketId === "all"
      ? marketData
          .map((m: any) => m.id)
          .filter(Boolean)
          .join(",")
      : selectedMarketId;

  // Fetch emissions based on selected market
  const { data: emissionData = [] } = useGetEmissionQuery(marketIdParam, {
    skip:
      !marketIdParam || (selectedMarketId === "all" && marketData.length === 0),
  });

  // Prepare emission query param
  const emissionIdParam =
    selectedEmissionId === "all"
      ? emissionData
          .map((e: any) => e.id)
          .filter(Boolean)
          .join(",")
      : selectedEmissionId;

  // Fetch models based on selected emission
  const { data: modelData = [] } = useGetModelQuery(emissionIdParam, {
    skip:
      !emissionIdParam ||
      !selectedMarketId ||
      (selectedEmissionId === "all" && emissionData.length === 0),
  });

  // Reset emission & model if market changes
  useEffect(() => {
    if (marketId && marketId !== selectedMarketId) {
      form.setValue("select_emission", "");
      form.setValue("select_model", "");
    }
    setMarketId(selectedMarketId);
  }, [selectedMarketId]);

  // Reset model if emission changes
  useEffect(() => {
    if (emissionId && emissionId !== selectedEmissionId) {
      form.setValue("select_model", "");
    }
    setEmissionId(selectedEmissionId);
  }, [selectedEmissionId]);

  // Final form submit handler
  const onSubmit = async (values: any) => {
    const selectedMarketIds =
      values.select_market === "all"
        ? marketData
            .map((m: any) => m.id)
            .filter(Boolean)
            .join(",")
        : values.select_market;

    const selectedEmissionIds =
      values.select_emission === "all"
        ? emissionData
            .map((e: any) => e.id)
            .filter(Boolean)
            .join(",")
        : values.select_emission;

    const selectedModelIds =
      values.select_model === "all"
        ? modelData
            .map((m: any) => m.id)
            .filter(Boolean)
            .join(",")
        : values.select_model;

    try {
      if (shouldSubmit) {
        handleSubmit({
          values,
          marketData,
          emissionData,
          modelData,
          selectedMarketIds,
          selectedEmissionIds,
          selectedModelIds,
          form,
        });
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  // Disable search if any dropdown is empty
  const isSubmitDisabled =
    !form.watch("select_market") ||
    !form.watch("select_emission") ||
    !form.watch("select_model");

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      value={searchAccordionValue}
      onValueChange={(val) => dispatch(setSearchAccordionValue(val))}
    >
      <AccordionItem
        value="search-form"
        className="w-full border rounded-md text-left cursor-pointer shadow-sm"
      >
        <AccordionTrigger className="w-full px-5 py-6 md:px-4 md:py-5 text-left cursor-pointer hover:no-underline">
          <div>
            <p>Select Model</p>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pb-0">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full flex flex-col justify-center "
            >
              {/* Dropdowns Grid */}
              <div className="grid grid-cols-3 md:grid-cols-1 items-end gap-5 w-full p-5 md:p-4">
                {/* MARKET */}
                <FormField
                  control={form.control}
                  name="select_market"
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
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

                {/* EMISSION */}
                <FormField
                  control={form.control}
                  name="select_emission"
                  render={({ field }) => (
                    <FormItem>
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

                {/* MODEL */}
                <FormField
                  control={form.control}
                  name="select_model"
                  render={({ field }) => (
                    <FormItem>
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
                            {location.pathname === "/parts" && (
                              <SelectItem key="all" value="all">
                                All
                              </SelectItem>
                            )}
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

              {/* Form Buttons */}
              <div className="flex justify-end md:justify-center gap-4 px-10 py-5 md:gap-3 md:px-7 sm:px-5 md:py-3 bg-gray-100">
                <Button
                  variant="outline"
                  type="reset"
                  onClick={() => {
                    form.reset();
                    dispatch(setGraphicalSearchComponent(false));
                    dispatch(setCollisionSearchComponent(false));
                  }}
                >
                  Reset
                </Button>
                <Button type="submit" disabled={isSubmitDisabled}>
                  Search
                </Button>
              </div>
            </form>
          </Form>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default Search;
