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
  usePostFertMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import { Input } from "@/components/ui/input";

// Form Schema
const FormSchema = z.object({
  division: z.string().optional(),
  emission: z.string().optional(),
  application: z.string().optional(),
  model: z.string().optional(),
  fertList: z.string().optional(),
});

// Types for stored data
interface StoredData {
  tab: string;
  formValues: {
    division?: string;
    emission?: string;
    application?: string;
    model?: string;
    fertList?: string;
  };
  dropdownData: {
    divisions: any[];
    emissions: any[];
    applications: any[];
    models: any[];
    ferts: any[];
  };
  selectedIds: {
    divisionId: string | null;
    emissionId: string | null;
    applicationId: string | null;
    modelId: string | null;
  };
}

const Aggregate = () => {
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
  const [postFert, { data: ferts, isLoading: isFertLoading }] =
    usePostFertMutation();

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
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);

  // State for stored dropdown data
  const [storedDivisions, setStoredDivisions] = useState<any[]>([]);
  const [storedEmissions, setStoredEmissions] = useState<any[]>([]);
  const [storedApplications, setStoredApplications] = useState<any[]>([]);
  const [storedModels, setStoredModels] = useState<any[]>([]);
  const [storedFerts, setStoredFerts] = useState<any[]>([]);

  // Error states - only track if API failed
  const [emissionError, setEmissionError] = useState<boolean>(false);
  const [applicationError, setApplicationError] = useState<boolean>(false);
  const [modelError, setModelError] = useState<boolean>(false);
  const [fertError, setFertError] = useState<boolean>(false);

  // State to track if we're restoring from localStorage
  const [isRestoring, setIsRestoring] = useState<boolean>(false);
  const [hasInitializedFromStorage, setHasInitializedFromStorage] =
    useState<boolean>(false);

  // Initialize form with default values
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      division: "",
      emission: "",
      application: "",
      model: "",
      fertList: "",
    },
  });

  const selectedDivision = form.watch("division");
  const selectedEmission = form.watch("emission");
  const selectedApplication = form.watch("application");
  const selectedModel = form.watch("model");

  useEffect(() => {
    localStorage.removeItem("value");
    localStorage.removeItem("secondValue");
    localStorage.removeItem("thirdValue");
  }, []);

  // Function to save complete data to localStorage
  const saveToLocalStorage = () => {
    const currentValues = form.getValues();
    const dataToStore: StoredData = {
      tab: "aggregate",
      formValues: currentValues,
      dropdownData: {
        divisions: divisions || storedDivisions,
        emissions: emissions || storedEmissions,
        applications: applications || storedApplications,
        models: models || storedModels,
        ferts: ferts || storedFerts,
      },
      selectedIds: {
        divisionId: selectedDivisionId,
        emissionId: selectedEmissionId,
        applicationId: selectedApplicationId,
        modelId: selectedModelId,
      },
    };

    localStorage.setItem(
      "aggregate_complete_data",
      JSON.stringify(dataToStore)
    );
  };

  // Function to load complete data from localStorage
  const loadFromLocalStorage = () => {
    const savedData = localStorage.getItem("aggregate_complete_data");
    if (savedData) {
      try {
        const parsedData: StoredData = JSON.parse(savedData);
        if (parsedData.tab === "aggregate") {
          setIsRestoring(true);

          // Restore dropdown data
          setStoredDivisions(parsedData.dropdownData.divisions || []);
          setStoredEmissions(parsedData.dropdownData.emissions || []);
          setStoredApplications(parsedData.dropdownData.applications || []);
          setStoredModels(parsedData.dropdownData.models || []);
          setStoredFerts(parsedData.dropdownData.ferts || []);

          // Restore selected IDs
          setSelectedDivisionId(parsedData.selectedIds.divisionId);
          setSelectedEmissionId(parsedData.selectedIds.emissionId);
          setSelectedApplicationId(parsedData.selectedIds.applicationId);
          setSelectedModelId(parsedData.selectedIds.modelId);

          // Restore form values
          form.setValue("division", parsedData.formValues.division || "");
          form.setValue("emission", parsedData.formValues.emission || "");
          form.setValue("application", parsedData.formValues.application || "");
          form.setValue("model", parsedData.formValues.model || "");
          form.setValue("fertList", parsedData.formValues.fertList || "");

          setIsRestoring(false);
          setHasInitializedFromStorage(true);
          return true;
        }
      } catch (error) {
        console.error("Error parsing saved data:", error);
      }
    }
    return false;
  };

  // Load data on component mount
  useEffect(() => {
    const initializeComponent = async () => {
      // First try to load from localStorage
      const loadedFromStorage = loadFromLocalStorage();

      if (!loadedFromStorage) {
        // If no stored data, load divisions from API
        await triggerGetDivisions();
      }

      setHasInitializedFromStorage(true);
    };

    initializeComponent();
  }, []);

  // Reset dependent fields when division changes (but not during restore)
  useEffect(() => {
    if (
      !isRestoring &&
      hasInitializedFromStorage &&
      selectedDivision !== undefined
    ) {
      const currentDivisionId = selectedDivisionId;
      const newDivisionId = form.getValues("division");

      if (currentDivisionId !== newDivisionId && hasInitializedFromStorage) {
        form.setValue("emission", "");
        setSelectedEmissionId(null);
        form.setValue("application", "");
        setSelectedApplicationId(null);
        form.setValue("model", "");
        setSelectedModelId(null);
        form.setValue("fertList", "");
        setStoredEmissions([]);
        setStoredApplications([]);
        setStoredModels([]);
        setStoredFerts([]);
        setEmissionError(false);
        setApplicationError(false);
        setModelError(false);
        setFertError(false);
      }
    }
  }, [selectedDivision, isRestoring, hasInitializedFromStorage]);

  // Similar reset effects for other fields...
  useEffect(() => {
    if (
      !isRestoring &&
      hasInitializedFromStorage &&
      selectedEmission !== undefined
    ) {
      const currentEmissionId = selectedEmissionId;
      const newEmissionId = form.getValues("emission");

      if (currentEmissionId !== newEmissionId && hasInitializedFromStorage) {
        form.setValue("application", "");
        setSelectedApplicationId(null);
        form.setValue("model", "");
        setSelectedModelId(null);
        form.setValue("fertList", "");
        setStoredApplications([]);
        setStoredModels([]);
        setStoredFerts([]);
        setApplicationError(false);
        setModelError(false);
        setFertError(false);
      }
    }
  }, [selectedEmission, isRestoring, hasInitializedFromStorage]);

  useEffect(() => {
    if (
      !isRestoring &&
      hasInitializedFromStorage &&
      selectedApplication !== undefined
    ) {
      const currentApplicationId = selectedApplicationId;
      const newApplicationId = form.getValues("application");

      if (
        currentApplicationId !== newApplicationId &&
        hasInitializedFromStorage
      ) {
        form.setValue("model", "");
        setSelectedModelId(null);
        form.setValue("fertList", "");
        setStoredModels([]);
        setStoredFerts([]);
        setModelError(false);
        setFertError(false);
      }
    }
  }, [selectedApplication, isRestoring, hasInitializedFromStorage]);

  useEffect(() => {
    if (
      !isRestoring &&
      hasInitializedFromStorage &&
      selectedModel !== undefined
    ) {
      const currentModelId = selectedModelId;
      const newModelId = form.getValues("model");

      if (currentModelId !== newModelId && hasInitializedFromStorage) {
        form.setValue("fertList", "");
        setStoredFerts([]);
        setFertError(false);
      }
    }
  }, [selectedModel, isRestoring, hasInitializedFromStorage]);

  // Auto-save to localStorage whenever values change
  useEffect(() => {
    if (!isRestoring && hasInitializedFromStorage) {
      saveToLocalStorage();
    }
  }, [
    selectedDivision,
    selectedEmission,
    selectedApplication,
    selectedModel,
    form.watch("fertList"),
    divisions,
    emissions,
    applications,
    models,
    ferts,
    selectedDivisionId,
    selectedEmissionId,
    selectedApplicationId,
    selectedModelId,
    isRestoring,
    hasInitializedFromStorage,
  ]);

  // Handles Division selection
  const handleDivisionChange = async (value: string) => {
    form.setValue("division", value);
    setSelectedDivisionId(value);
    setSelectedEmissionId(null);
    setSelectedApplicationId(null);
    setSelectedModelId(null);

    form.setValue("emission", "");
    form.setValue("application", "");
    form.setValue("model", "");
    form.setValue("fertList", "");

    setStoredEmissions([]);
    setStoredApplications([]);
    setStoredModels([]);
    setStoredFerts([]);

    try {
      // Always make API call for emissions, even if "All" is selected
      if (value === "0") {
        const result = await postEmission({ div_id: 0 }).unwrap();
        setStoredEmissions(result || []);
        setEmissionError(false);
      } else {
        const result = await postEmission({ div_id: Number(value) }).unwrap();
        setStoredEmissions(result || []);
        setEmissionError(false);
      }
    } catch (error: any) {
      setEmissionError(true);
      toast.error(error.data?.detail || "Error loading emissions");
    }
  };

  // Handles Emission selection
  const handleEmissionChange = async (value: string) => {
    form.setValue("emission", value);
    setSelectedEmissionId(value);
    form.setValue("application", "");
    form.setValue("model", "");
    form.setValue("fertList", "");

    setStoredApplications([]);
    setStoredModels([]);
    setStoredFerts([]);

    try {
      if (selectedDivisionId) {
        const result = await postApplication({
          div_id: selectedDivisionId === "0" ? 0 : Number(selectedDivisionId),
          emission_id: value === "0" ? 0 : Number(value),
        }).unwrap();
        setStoredApplications(result || []);
        setApplicationError(false);
      }
    } catch (error: any) {
      setApplicationError(true);
      toast.error(error.data?.detail || "Error loading applications");
    }
  };

  // Handles Application selection
  const handleApplicationChange = async (value: string) => {
    form.setValue("application", value);
    setSelectedApplicationId(value);
    form.setValue("model", "");
    form.setValue("fertList", "");

    setStoredModels([]);
    setStoredFerts([]);

    try {
      if (selectedDivisionId && selectedEmissionId) {
        const result = await postModel({
          div_id: selectedDivisionId === "0" ? 0 : Number(selectedDivisionId),
          emission_id:
            selectedEmissionId === "0" ? 0 : Number(selectedEmissionId),
          app_id: value === "0" ? 0 : Number(value),
        }).unwrap();
        setStoredModels(result || []);
        setModelError(false);
      }
    } catch (error: any) {
      setModelError(true);
      toast.error(error.data?.detail || "Error loading models");
    }
  };

  // Handles Model selection
  const handleModelChange = async (value: string) => {
    form.setValue("model", value);
    setSelectedModelId(value);
    form.setValue("fertList", "");

    setStoredFerts([]);

    try {
      if (selectedDivisionId && selectedEmissionId && selectedApplicationId) {
        const result = await postFert({
          div_id: selectedDivisionId === "0" ? 0 : Number(selectedDivisionId),
          emission_id:
            selectedEmissionId === "0" ? 0 : Number(selectedEmissionId),
          app_id:
            selectedApplicationId === "0" ? 0 : Number(selectedApplicationId),
          model_id: value === "0" ? 0 : Number(value),
        }).unwrap();
        setStoredFerts(result || []);
        setFertError(false);
      }
    } catch (error: any) {
      setFertError(true);
      toast.error(error.data?.detail || "Error loading ferts");
    }
  };

  // Form submit handler
  // const onSubmit = (data: z.infer<typeof FormSchema>) => {
  //   saveToLocalStorage();
  //   // Keep the old localStorage for backward compatibility
  //   localStorage.setItem(
  //     "searchSelection",
  //     JSON.stringify({ tab: "aggregate", ...data })
  //   );
  //   localStorage.removeItem("advance_complete_data");
  //   localStorage.removeItem("collision_complete_data");
  //   localStorage.removeItem("graphical_complete_data");
  //   localStorage.removeItem("graphicalSearchResponse");
  //   navigate("/parts/aggregate", {
  //     state: {
  //       from: location.pathname,
  //       requestBody: {
  //         div_id: Number(data.division),
  //         emission_id: Number(data.emission),
  //         app_id: Number(data.application),
  //         model_id: Number(data.model),
  //         fert_id: Number(data.fertList),
  //       },
  //     },
  //   });
  // };

  // Form submit handler
  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    saveToLocalStorage();
    // Keep the old localStorage for backward compatibility
    localStorage.setItem(
      "searchSelection",
      JSON.stringify({ tab: "aggregate", ...data })
    );
    localStorage.removeItem("advance_complete_data");
    localStorage.removeItem("collision_complete_data");
    localStorage.removeItem("graphical_complete_data");
    localStorage.removeItem("graphicalSearchResponse");

    // Get the fert value
    const fertsList = ferts || storedFerts || [];
    const selectedFertObj = fertsList.find(
      (fert) => String(fert.fert_id) === String(data.fertList)
    );
    const value = selectedFertObj?.fert_no; // Use fert_no (the display name)

    // Store 'value' in localStorage
    localStorage.setItem("value", JSON.stringify(value));

    navigate("/parts/aggregate", {
      state: {
        from: location.pathname,
        requestBody: {
          div_id: Number(data.division),
          emission_id: Number(data.emission),
          app_id: Number(data.application),
          model_id: Number(data.model),
          fert_id: Number(data.fertList),
        },
        // NO value passed in state!
      },
    });
  };

  // Disable search if any dropdown is empty
  const isSubmitDisabled =
    !form.watch("division") ||
    !form.watch("emission") ||
    !form.watch("application") ||
    !form.watch("model") ||
    !form.watch("fertList");

  // Get current data to display (either from API or stored)
  const currentDivisions = divisions.length > 0 ? divisions : storedDivisions;
  const currentEmissions = emissions || storedEmissions;
  const currentApplications = applications || storedApplications;
  const currentModels = models || storedModels;
  const currentFerts = ferts || storedFerts;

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
            <div className="flex flex-col gap-5 w-full">
              <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
                <FormItem>
                  <p className="text-xs text-gray-500">Chassis Number</p>
                  <Input
                    placeholder="Chassis No."
                    // {...field}
                    className="px-5 py-6 border-gray-400"
                  />
                </FormItem>
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full ">
                {/* Division Dropdown */}
                <FormField
                  control={form.control}
                  name="division"
                  render={({ field }) => (
                    <FormItem>
                      <p className="text-xs text-gray-500">Division</p>
                      <Select
                        onOpenChange={(open) =>
                          open &&
                          !currentDivisions.length &&
                          triggerGetDivisions()
                        }
                        onValueChange={handleDivisionChange}
                        value={field.value}
                      >
                        <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                          <SelectValue placeholder="Select Division" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {isDivisionLoading && !currentDivisions.length ? (
                              <SelectItem value="__loading__" disabled>
                                Loading...
                              </SelectItem>
                            ) : (
                              <>
                                <SelectItem value="0">All</SelectItem>
                                {currentDivisions.map((division) => (
                                  <SelectItem
                                    key={division.div_id}
                                    value={String(division.div_id)}
                                  >
                                    {division.div_name}
                                  </SelectItem>
                                ))}
                              </>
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
                          !selectedDivisionId ||
                          selectedDivisionId === "" ||
                          emissionError ||
                          !currentEmissions.length
                        }
                      >
                        <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                          <SelectValue placeholder="Select Emission" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {isEmissionLoading && !currentEmissions.length ? (
                              <SelectItem value="__loading__" disabled>
                                Loading...
                              </SelectItem>
                            ) : (
                              <>
                                <SelectItem value="0">All</SelectItem>
                                {currentEmissions.map((emission) => (
                                  <SelectItem
                                    key={emission.emission_id}
                                    value={String(emission.emission_id)}
                                  >
                                    {emission.emission_type}
                                  </SelectItem>
                                ))}
                              </>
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
                          !selectedEmissionId ||
                          selectedEmissionId === "" ||
                          applicationError ||
                          !currentApplications.length
                        }
                      >
                        <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                          <SelectValue placeholder="Select Application" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {isApplicationLoading &&
                            !currentApplications.length ? (
                              <SelectItem value="__loading__" disabled>
                                Loading...
                              </SelectItem>
                            ) : (
                              <>
                                <SelectItem value="0">All</SelectItem>
                                {currentApplications.map((application) => (
                                  <SelectItem
                                    key={application.app_id}
                                    value={String(application.app_id)}
                                  >
                                    {application.application_type}
                                  </SelectItem>
                                ))}
                              </>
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
                          !selectedApplicationId ||
                          selectedApplicationId === "" ||
                          modelError ||
                          !currentModels.length
                        }
                      >
                        <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                          <SelectValue placeholder="Select Model" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {isModelLoading && !currentModels.length ? (
                              <SelectItem value="__loading__" disabled>
                                Loading...
                              </SelectItem>
                            ) : (
                              <>
                                <SelectItem value="0">All</SelectItem>
                                {currentModels.map((model) => (
                                  <SelectItem
                                    key={model.model_id}
                                    value={String(model.model_id)}
                                  >
                                    {model.model_name}
                                  </SelectItem>
                                ))}
                              </>
                            )}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />

                {/* Fert List Dropdown */}
                <FormField
                  control={form.control}
                  name="fertList"
                  render={({ field }) => (
                    <FormItem>
                      <p className="text-xs text-gray-500">Fert List</p>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        disabled={
                          !selectedModelId ||
                          selectedModelId === "" ||
                          fertError ||
                          !currentFerts.length
                        }
                      >
                        <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                          <SelectValue placeholder="Select Fert Number" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {isFertLoading && !currentFerts.length ? (
                              <SelectItem value="__loading__" disabled>
                                Loading...
                              </SelectItem>
                            ) : (
                              <>
                                <SelectItem value="0">All</SelectItem>
                                {currentFerts.map((fert) => (
                                  <SelectItem
                                    key={fert.fert_id}
                                    value={String(fert.fert_id)}
                                  >
                                    {fert.fert_no}
                                  </SelectItem>
                                ))}
                              </>
                            )}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </div>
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
                setSelectedModelId(null);
                setStoredDivisions([]);
                setStoredEmissions([]);
                setStoredApplications([]);
                setStoredModels([]);
                setStoredFerts([]);
                setEmissionError(false);
                setApplicationError(false);
                setModelError(false);
                setFertError(false);
                // Clear localStorage
                localStorage.removeItem("advance_complete_data");
                localStorage.removeItem("aggregate_complete_data");
                localStorage.removeItem("collision_complete_data");
                localStorage.removeItem("graphical_complete_data");
                localStorage.removeItem("graphicalSearchResponse");
              }}
            >
              Reset
            </Button>
            <Button
              type="submit"
              onClick={form.handleSubmit(onSubmit)}
              disabled={isSubmitDisabled}
            >
              Search
            </Button>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default Aggregate;
