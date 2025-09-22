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
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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

// Form Schema
const FormSchema = z.object({
  type: z.enum(["chessis", "registration", "fert", "division", "part"]),
  chessis: z.string().optional(),
  registration: z.string().optional(),
  fert: z.string().optional(),
  division: z.string().optional(),
  emission: z.string().optional(),
  application: z.string().optional(),
  model: z.string().optional(),
  fertList: z.string().optional(),
  partNumber: z.string().optional(),
  partDescription: z.string().optional(),
});

// Types for stored data
interface StoredData {
  tab: string;
  formValues: {
    type?: "chessis" | "registration" | "fert" | "division" | "part";
    chessis?: string;
    registration?: string;
    fert?: string;
    division?: string;
    emission?: string;
    application?: string;
    model?: string;
    fertList?: string;
    partNumber?: string;
    partDescription?: string;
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
  selectedDropdowns: any;
}

const Advance = () => {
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
  const [selectedDropdowns, setSelectedDropdowns] = useState<any>({});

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
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      type: "chessis",
      chessis: "",
      registration: "",
      fert: "",
      division: "",
      emission: "",
      application: "",
      model: "",
      fertList: "",
      partNumber: "",
      partDescription: "",
    },
  });

  const selectedType = form.watch("type");
  const selectedDivision = form.watch("division");
  const selectedEmission = form.watch("emission");
  const selectedApplication = form.watch("application");
  const selectedModel = form.watch("model");

  // Function to save complete data to localStorage
  const saveToLocalStorage = () => {
    const currentValues = form.getValues();
    const dataToStore: StoredData = {
      tab: "advance",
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
      selectedDropdowns,
    };

    localStorage.setItem("advance_complete_data", JSON.stringify(dataToStore));
  };

  // Function to load complete data from localStorage
  const loadFromLocalStorage = () => {
    const savedData = localStorage.getItem("advance_complete_data");
    if (savedData) {
      try {
        const parsedData: StoredData = JSON.parse(savedData);
        if (parsedData.tab === "advance") {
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

          // Restore selected dropdowns
          setSelectedDropdowns(parsedData.selectedDropdowns || {});

          // Restore form values
          form.setValue("type", parsedData.formValues.type || "chessis");
          form.setValue("chessis", parsedData.formValues.chessis || "");
          form.setValue(
            "registration",
            parsedData.formValues.registration || ""
          );
          form.setValue("fert", parsedData.formValues.fert || "");
          form.setValue("division", parsedData.formValues.division || "");
          form.setValue("emission", parsedData.formValues.emission || "");
          form.setValue("application", parsedData.formValues.application || "");
          form.setValue("model", parsedData.formValues.model || "");
          form.setValue("fertList", parsedData.formValues.fertList || "");
          form.setValue("partNumber", parsedData.formValues.partNumber || "");
          form.setValue(
            "partDescription",
            parsedData.formValues.partDescription || ""
          );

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
        // If no stored data, load divisions from API if needed
        const currentType = form.getValues("type");
        if (currentType === "division") {
          await triggerGetDivisions();
        }
      }

      setHasInitializedFromStorage(true);
    };

    initializeComponent();

    localStorage.removeItem("value");
    localStorage.removeItem("secondValue");
    localStorage.removeItem("thirdValue");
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
    selectedType,
    form.watch("chessis"),
    form.watch("registration"),
    form.watch("fert"),
    selectedDivision,
    selectedEmission,
    selectedApplication,
    selectedModel,
    form.watch("fertList"),
    form.watch("partNumber"),
    form.watch("partDescription"),
    divisions,
    emissions,
    applications,
    models,
    ferts,
    selectedDivisionId,
    selectedEmissionId,
    selectedApplicationId,
    selectedModelId,
    selectedDropdowns,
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

    const selectedDivision =
      value === "0"
        ? { div_id: 0, div_name: "All" }
        : (divisions.length > 0 ? divisions : storedDivisions).find(
            (division) => String(division.div_id) === value
          );

    setSelectedDropdowns({
      ...selectedDropdowns,
      selectedDivision,
    });

    form.setValue("emission", "");
    form.setValue("application", "");
    form.setValue("model", "");
    form.setValue("fertList", "");

    setStoredEmissions([]);
    setStoredApplications([]);
    setStoredModels([]);
    setStoredFerts([]);

    try {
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

    const selectedEmission =
      value === "0"
        ? { emission_id: 0, emission_type: "All" }
        : (emissions || storedEmissions)?.find(
            (emission) => String(emission.emission_id) === value
          );

    setSelectedDropdowns({
      ...selectedDropdowns,
      selectedEmission,
    });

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

    const selectedApplication =
      value === "0"
        ? { app_id: 0, application_type: "All" }
        : (applications || storedApplications)?.find(
            (application) => String(application.app_id) === value
          );

    setSelectedDropdowns({
      ...selectedDropdowns,
      selectedApplication,
    });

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

    const selectedModel =
      value === "0"
        ? { model_id: 0, model_name: "All" }
        : (models || storedModels)?.find(
            (model) => String(model.model_id) === value
          );

    setSelectedDropdowns({
      ...selectedDropdowns,
      selectedModel,
    });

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

  // Handles Fert selection
  const handleFertsChange = (value: string) => {
    form.setValue("fertList", value);

    const selectedFerts =
      value === "0"
        ? { fert_id: 0, fert_no: "All" }
        : (ferts || storedFerts)?.find(
            (fert) => String(fert.fert_id) === value
          );

    setSelectedDropdowns({
      ...selectedDropdowns,
      selectedFerts,
    });
  };

  // Form Submit handler
  // const onSubmit = (data: z.infer<typeof FormSchema>) => {
  //   saveToLocalStorage();
  //   // Keep the old localStorage for backward compatibility
  //   localStorage.setItem(
  //     "searchSelection",
  //     JSON.stringify({ tab: "advance", ...data })
  //   );
  //   localStorage.removeItem("aggregate_complete_data");
  //   localStorage.removeItem("collision_complete_data");
  //   localStorage.removeItem("graphical_complete_data");
  //   localStorage.removeItem("graphicalSearchResponse");

  //   if (data.type === "division") {
  //     navigate("/parts/aggregate", {
  //       state: {
  //         from: location.pathname,
  //         requestBody: {
  //           div_id: Number(data.division),
  //           emission_id: Number(data.emission),
  //           app_id: Number(data.application),
  //           model_id: Number(data.model),
  //           fert_id: Number(data.fertList),
  //         },
  //         value: "test",
  //       },
  //     });
  //   } else {
  //     navigate("/parts/advance-search-result", {
  //       state: {
  //         searchCriteria: { tab: "advance", ...data, value: "test" },
  //       },
  //     });
  //   }
  // };

  // Form Submit handler
  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    saveToLocalStorage();
    localStorage.setItem(
      "searchSelection",
      JSON.stringify({ tab: "advance", ...data })
    );
    localStorage.removeItem("aggregate_complete_data");
    localStorage.removeItem("collision_complete_data");
    localStorage.removeItem("graphical_complete_data");
    localStorage.removeItem("graphicalSearchResponse");

    // Determine the field value to use based on the selected type
    let value: string | undefined = undefined;

    switch (data.type) {
      case "chessis":
        value = data.chessis;
        break;
      case "registration":
        value = data.registration;
        break;
      case "fert":
        value = data.fert;
        break;
      case "division": {
        const fertsList = ferts || storedFerts || [];

        // Ensure proper type matching
        const selectedFertObj = fertsList.find(
          (fert) => String(fert.fert_id) === String(data.fertList)
        );

        value = selectedFertObj?.fert_no;
        break;
      }
      case "part":
        value = data.partNumber?.trim()
          ? data.partNumber
          : data.partDescription;
        break;
      default:
        value = undefined;
    }

    // Store 'value' in localStorage
    localStorage.setItem("value", JSON.stringify(value));

    if (data.type === "division") {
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
        },
      });
    } else {
      navigate("/parts/advance-search-result", {
        state: {
          searchCriteria: { tab: "advance", ...data },
        },
      });
    }
  };

  // Live watched values
  const watchedValues = form.watch();
  const isSubmitDisabled = (() => {
    switch (selectedType) {
      case "chessis":
        return !watchedValues.chessis?.trim();
      case "registration":
        return !watchedValues.registration?.trim();
      case "fert":
        return !watchedValues.fert?.trim();
      case "part":
        return (
          !watchedValues.partNumber?.trim() &&
          !watchedValues.partDescription?.trim()
        );
      case "division":
        return (
          !watchedValues.division?.trim() ||
          !watchedValues.emission?.trim() ||
          !watchedValues.application?.trim() ||
          !watchedValues.model?.trim() ||
          !watchedValues.fertList?.trim()
        );
      default:
        return true;
    }
  })();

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
        <AccordionTrigger
          onClick={(e) => e.stopPropagation()}
          className="w-full px-5 py-6 md:px-4 text-left cursor-pointer hover:no-underline"
        >
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className=" flex flex-col justify-center"
            >
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <RadioGroup
                    onClick={(e) => e.stopPropagation()}
                    onValueChange={(value) => {
                      field.onChange(value);
                      if (!isRestoring) {
                        setSelectedDivisionId(null);
                        setSelectedEmissionId(null);
                        setSelectedApplicationId(null);
                        setSelectedModelId(null);
                        form.reset({
                          type: value,
                          chessis: "",
                          registration: "",
                          fert: "",
                          division: "",
                          emission: "",
                          application: "",
                          model: "",
                          fertList: "",
                          partNumber: "",
                          partDescription: "",
                        } as z.infer<typeof FormSchema>);

                        // Load divisions if switching to division type
                        if (value === "division" && !currentDivisions.length) {
                          triggerGetDivisions();
                        }
                      }
                    }}
                    value={field.value}
                    className="flex flex-wrap gap-10 md:gap-7 "
                  >
                    {[
                      { value: "chessis", label: "Chassis No." },
                      { value: "registration", label: "Registration No." },
                      { value: "fert", label: "Fert No." },
                      { value: "division", label: "Model" },
                      { value: "part", label: "Part No & Description" },
                    ].map(({ value, label }) => (
                      <FormItem key={value} className="cursor-pointer">
                        <label
                          htmlFor={value}
                          className="flex items-center gap-2 sm:gap-1.5 cursor-pointer"
                        >
                          <RadioGroupItem
                            id={value}
                            value={value}
                            className="border-primary"
                          />
                          <FormLabel htmlFor={value} className="cursor-pointer">
                            {label}
                          </FormLabel>
                        </label>
                      </FormItem>
                    ))}
                  </RadioGroup>
                )}
              />
            </form>
          </Form>
        </AccordionTrigger>

        <AccordionContent className="pb-0">
          <div className="w-full flex justify-between items-center gap-5 px-5 pb-5 sm:pb-5 md:px-4 md:gap-4 sm:gap-3 lg:flex-col">
            {/* Chessis */}
            {selectedType === "chessis" && (
              <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
                <FormField
                  control={form.control}
                  name="chessis"
                  render={({ field }) => (
                    <FormItem>
                      <p className="text-xs text-gray-500">Chassis Number</p>
                      <Input
                        placeholder="Chassis No."
                        {...field}
                        className="px-5 py-6 border-gray-400"
                      />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Registration */}
            {selectedType === "registration" && (
              <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1  gap-5 w-full">
                <FormField
                  control={form.control}
                  name="registration"
                  render={({ field }) => (
                    <FormItem>
                      <p className="text-xs text-gray-500">
                        Registration Number
                      </p>
                      <Input
                        placeholder="Registration No."
                        {...field}
                        className="px-5 py-6 border-gray-400"
                      />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Fert  */}
            {selectedType === "fert" && (
              <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
                <FormField
                  control={form.control}
                  name="fert"
                  render={({ field }) => (
                    <FormItem>
                      <p className="text-xs text-gray-500">Fert Number</p>
                      <Input
                        placeholder="Fert No."
                        {...field}
                        className="px-5 py-6 border-gray-400"
                      />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Division */}
            {selectedType === "division" && (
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
                        onValueChange={handleFertsChange}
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
            )}

            {/* Part Number & Part Description */}
            {selectedType === "part" && (
              <div className="flex flex-col gap-5 w-full">
                <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
                  <FormField
                    control={form.control}
                    name="chessis"
                    render={() => (
                      <FormItem>
                        <p className="text-xs text-gray-500">Chassis Number</p>
                        <Input
                          placeholder="Chassis No."
                          // {...field}
                          className="px-5 py-6 border-gray-400"
                        />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full sm:grid-cols-1 sm:gap-4">
                  <FormField
                    control={form.control}
                    name="partNumber"
                    render={({ field }) => (
                      <FormItem>
                        <p className="text-xs text-gray-500">Part Number</p>
                        <Input
                          placeholder="Part Number"
                          {...field}
                          className="px-5 py-6 border-gray-400"
                        />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="partDescription"
                    render={({ field }) => (
                      <FormItem>
                        <p className="text-xs text-gray-500">
                          Part Description
                        </p>
                        <Input
                          placeholder="Part Description"
                          {...field}
                          className="px-5 py-6 border-gray-400"
                        />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}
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
                setSelectedDropdowns({});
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

export default Advance;
