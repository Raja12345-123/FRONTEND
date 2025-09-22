import { useEffect, useState } from "react";

//Alert
import toast from "react-hot-toast";

//Routing
import { useNavigate } from "react-router";

//Form
import { useForm } from "react-hook-form";

//Validation
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

//UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FormField, FormItem } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Redux
import {
  useLazyGetDivisionQuery,
  usePostEmissionMutation,
  usePostApplicationMutation,
  usePostModelMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import ButtonLoader from "@/components/core/loader/buttonLoader";
import { usePostServiceAggregateSearchMutation } from "@/redux/slice/api/service/serviceApiSlice";

// Updated Form Schema
const FormSchema = z.object({
  division: z.string().optional(),
  emission: z.string().optional(),
  application: z.string().optional(),
  model: z.string().optional(),
});

const ShopManual = () => {
  const navigate = useNavigate();

  //API Calls
  const [
    triggerGetDivisions,
    { data: divisions = [], isLoading: isDivisionLoading },
  ] = useLazyGetDivisionQuery();
  const [postEmission, { data: emissions, isLoading: isEmissionLoading }] =
    usePostEmissionMutation();
  const [
    postApplication,
    { data: applications, isLoading: isApplicationLoading },
  ] = usePostApplicationMutation();
  const [postModel, { data: models, isLoading: isModelLoading }] =
    usePostModelMutation();

  const [postServiceAggregate, { isLoading }] =
    usePostServiceAggregateSearchMutation();

  // State for dropdown selections
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(
    null
  );
  const [selectedEmissionId, setSelectedEmissionId] = useState<string | null>(
    null
  );
  const [selectedApplicationId, setSelectedApplicationId] = useState<
    string | null
  >(null);

  // Get stored search selection from localStorage, if any
  // const searchSelectedRaw = localStorage.getItem("searchSelection");
  // const searchSelectedData = searchSelectedRaw
  //   ? (() => {
  //       const parsed = JSON.parse(searchSelectedRaw);
  //       return {
  //         ...parsed,
  //         type: Array.isArray(parsed.type)
  //           ? parsed.type[0]
  //           : parsed.type ?? "chessis",
  //       };
  //     })()
  //   : null;

  // Determine current tab (default to "aggregate" if none)
  // const tab = searchSelectedData?.tab ?? "aggregate";

  // Initialize form with default values depending on tab
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      division: "",
      emission: "",
      application: "",
      model: "",
    },
  });

  const selectedDivision = form.watch("division");
  const selectedEmission = form.watch("emission");
  const selectedApplication = form.watch("application");

  useEffect(() => {
    form.setValue("emission", "");
    setSelectedEmissionId(null);
    form.setValue("application", "");
    setSelectedApplicationId(null);
    form.setValue("model", "");
  }, [selectedDivision]);

  useEffect(() => {
    form.setValue("application", "");
    setSelectedApplicationId(null);
    form.setValue("model", "");
  }, [selectedEmission]);

  useEffect(() => {
    form.setValue("model", "");
  }, [selectedApplication]);

  // Handles Division selection
  const handleDivisionChange = async (value: string) => {
    form.setValue("division", value);
    setSelectedDivisionId(value);
    setSelectedEmissionId(null);
    setSelectedApplicationId(null);

    form.setValue("emission", "");
    form.setValue("application", "");
    form.setValue("model", "");

    try {
      if (value !== "all") {
        await postEmission({ div_id: Number(value) }).unwrap();
      }
    } catch (error: any) {
      toast.error(error.data.detail);
    }
  };

  // Handles Emission selection
  const handleEmissionChange = async (value: string) => {
    form.setValue("emission", value);
    setSelectedEmissionId(value);
    form.setValue("application", "");
    form.setValue("model", "");

    try {
      if (selectedDivisionId && value !== "all") {
        await postApplication({
          div_id: Number(selectedDivisionId),
          emission_id: Number(value),
        }).unwrap();
      }
    } catch (error: any) {
      toast.error(error.data.detail);
    }
  };

  // Handles Application selection
  const handleApplicationChange = async (value: string) => {
    form.setValue("application", value);
    setSelectedApplicationId(value);
    form.setValue("model", "");

    try {
      if (selectedDivisionId && selectedEmissionId && value !== "all") {
        await postModel({
          div_id: Number(selectedDivisionId),
          emission_id: Number(selectedEmissionId),
          app_id: Number(value),
        }).unwrap();
      }
    } catch (error: any) {
      toast.error(error.data.detail);
    }
  };

  // Handles Model selection
  const handleModelChange = async (value: string) => {
    form.setValue("model", value);

    // try {
    //   if (
    //     selectedDivisionId &&
    //     selectedEmissionId &&
    //     selectedApplicationId &&
    //     value !== "all"
    //   ) {
    //     await postFert({
    //       div_id: Number(selectedDivisionId),
    //       emission_id: Number(selectedEmissionId),
    //       app_id: Number(selectedApplicationId),
    //       model_id: Number(value),
    //     }).unwrap();
    //   }
    // } catch (error: any) {
    //   toast.error(error.data.detail);
    // }
  };

  // Form submit handler
  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    try {
      const response = await postServiceAggregate({
        div_id: Number(data.division),
        emission_id: Number(data.emission),
        app_id: Number(data.application),
        model_id: Number(data.model),
      }).unwrap();

      localStorage.setItem(
        "service_aggregate_params",
        JSON.stringify({
          div_id: Number(data.division),
          emission_id: Number(data.emission),
          app_id: Number(data.application),
          model_id: Number(data.model),
        })
      );

      localStorage.setItem(
        "serviceAggregateSearchResponse",
        JSON.stringify(response)
      );
      navigate("/shop-manual/manual");

      form.reset();
      setSelectedDivisionId(null);
      setSelectedEmissionId(null);
      setSelectedApplicationId(null);
    } catch (error: any) {
      toast.error(error?.data?.detail || "Search failed");
    }
  };

  // Disable search if any dropdown is empty
  const isSubmitDisabled =
    !form.watch("division") ||
    !form.watch("emission") ||
    !form.watch("application") ||
    !form.watch("model");

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="search-form"
      className="w-full"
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
          <div className="w-full flex justify-between items-center gap-5 px-5 pb-5 sm:pb-5 md:px-4 md:gap-4 sm:gap-3 lg:flex-col">
            <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full ">
              {/* Division Dropdown */}
              <FormField
                control={form.control}
                name="division"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Division</p>
                    <Select
                      onOpenChange={(open) => open && triggerGetDivisions()}
                      onValueChange={handleDivisionChange}
                      value={field.value}
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Division" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="0">All</SelectItem>
                          {isDivisionLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : (
                            divisions.map((division) => (
                              <SelectItem
                                key={division.div_id}
                                value={String(division.div_id)}
                              >
                                {division.div_name}
                              </SelectItem>
                            ))
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              {/* Emission Dropdown */}
              <FormField
                control={form.control}
                name="emission"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Emission</p>
                    <Select
                      onValueChange={handleEmissionChange}
                      value={field.value}
                      disabled={
                        !selectedDivisionId || selectedDivisionId === ""
                      }
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Emission" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="0">All</SelectItem>

                          {isEmissionLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : (
                            emissions &&
                            emissions.map((emission) => (
                              <SelectItem
                                key={emission.emission_id}
                                value={String(emission.emission_id)}
                              >
                                {emission.emission_type}
                              </SelectItem>
                            ))
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              {/* Application Dropdown */}
              <FormField
                control={form.control}
                name="application"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Application type</p>
                    <Select
                      onValueChange={handleApplicationChange}
                      value={field.value}
                      disabled={
                        !selectedEmissionId || selectedEmissionId === ""
                      }
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Application" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="0">All</SelectItem>
                          {isApplicationLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : (
                            applications &&
                            applications.map((application) => (
                              <SelectItem
                                key={application.app_id}
                                value={String(application.app_id)}
                              >
                                {application.application_type}
                              </SelectItem>
                            ))
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              {/* Model Dropdown */}
              <FormField
                control={form.control}
                name="model"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Model</p>
                    <Select
                      onValueChange={handleModelChange}
                      value={field.value}
                      disabled={
                        !selectedApplicationId || selectedApplicationId === ""
                      }
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="0">All</SelectItem>

                          {isModelLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : (
                            models &&
                            models.map((model) => (
                              <SelectItem
                                key={model.model_id}
                                value={String(model.model_id)}
                              >
                                {model.model_name}
                              </SelectItem>
                            ))
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Form Buttons */}
          <div className="flex justify-end md:justify-center gap-4 px-10 py-5 md:gap-3 md:px-7 sm:px-5 md:py-3 bg-gray-100">
            <Button
              variant="outline"
              type="reset"
              onClick={() => {
                form.reset();
                setSelectedDivisionId(null);
                setSelectedEmissionId(null);
                setSelectedApplicationId(null);
              }}
            >
              Reset
            </Button>
            <Button
              type="submit"
              onClick={form.handleSubmit(onSubmit)}
              disabled={isSubmitDisabled}
            >
              {isLoading ? <ButtonLoader /> : "Search"}
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ShopManual;
