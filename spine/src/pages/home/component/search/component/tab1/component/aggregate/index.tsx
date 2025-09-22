import { useEffect, useState } from "react";

//Alert
import toast from "react-hot-toast";

//Routing
import { useNavigate } from "react-router-dom";

//Form
import { useForm } from "react-hook-form";

//Validation
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

//UI Components
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem } from "@/components/ui/form";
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

// Updated Form Schema
const FormSchema = z.object({
  division: z.string().optional(),
  emission: z.string().optional(),
  application: z.string().optional(),
  model: z.string().optional(),
  fertList: z.string().optional(),
});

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

  // Error states - only track if API failed
  const [emissionError, setEmissionError] = useState<boolean>(false);
  const [applicationError, setApplicationError] = useState<boolean>(false);
  const [modelError, setModelError] = useState<boolean>(false);
  const [fertError, setFertError] = useState<boolean>(false);

  // Initialize form with default values depending on tab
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
    form.setValue("emission", "");
    setSelectedEmissionId(null);
    form.setValue("application", "");
    setSelectedApplicationId(null);
    form.setValue("model", "");
    setSelectedModelId(null);
    form.setValue("fertList", "");
    setEmissionError(false);
    setApplicationError(false);
    setModelError(false);
    setFertError(false);
  }, [selectedDivision]);

  useEffect(() => {
    form.setValue("application", "");
    setSelectedApplicationId(null);
    form.setValue("model", "");
    setSelectedModelId(null);
    form.setValue("fertList", "");
    setApplicationError(false);
    setModelError(false);
    setFertError(false);
  }, [selectedEmission]);

  useEffect(() => {
    form.setValue("model", "");
    setSelectedModelId(null);
    form.setValue("fertList", "");
    setModelError(false);
    setFertError(false);
  }, [selectedApplication]);

  useEffect(() => {
    form.setValue("fertList", "");
    setFertError(false);
  }, [selectedModel]);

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

    try {
      if (value !== "all") {
        await postEmission({ div_id: Number(value) }).unwrap();
        setEmissionError(false);
      }
    } catch (error: any) {
      setEmissionError(true);
      toast.error(error.data.detail);
    }
  };

  // Handles Emission selection
  const handleEmissionChange = async (value: string) => {
    form.setValue("emission", value);
    setSelectedEmissionId(value);
    form.setValue("application", "");
    form.setValue("model", "");
    form.setValue("fertList", "");

    try {
      if (selectedDivisionId && value !== "all") {
        await postApplication({
          div_id: Number(selectedDivisionId),
          emission_id: Number(value),
        }).unwrap();
        setApplicationError(false);
      }
    } catch (error: any) {
      setApplicationError(true);
      toast.error(error.data.detail);
    }
  };

  // Handles Application selection
  const handleApplicationChange = async (value: string) => {
    form.setValue("application", value);
    setSelectedApplicationId(value);
    form.setValue("model", "");
    form.setValue("fertList", "");

    try {
      if (selectedDivisionId && selectedEmissionId && value !== "all") {
        await postModel({
          div_id: Number(selectedDivisionId),
          emission_id: Number(selectedEmissionId),
          app_id: Number(value),
        }).unwrap();
        setModelError(false);
      }
    } catch (error: any) {
      setModelError(true);
      toast.error(error.data.detail);
    }
  };

  // Handles Model selection
  const handleModelChange = async (value: string) => {
    form.setValue("model", value);
    setSelectedModelId(value);
    form.setValue("fertList", "");

    try {
      if (
        selectedDivisionId &&
        selectedEmissionId &&
        selectedApplicationId &&
        value !== "all"
      ) {
        await postFert({
          div_id: Number(selectedDivisionId),
          emission_id: Number(selectedEmissionId),
          app_id: Number(selectedApplicationId),
          model_id: Number(value),
        }).unwrap();
        setFertError(false);
      }
    } catch (error: any) {
      setFertError(true);
      toast.error(error.data.detail);
    }
  };

  // Form submit handler
  // const onSubmit = (data: z.infer<typeof FormSchema>) => {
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
    localStorage.setItem(
      "searchSelection",
      JSON.stringify({ tab: "aggregate", ...data })
    );
    localStorage.removeItem("advance_complete_data");
    localStorage.removeItem("collision_complete_data");
    localStorage.removeItem("graphical_complete_data");
    localStorage.removeItem("graphicalSearchResponse");

    // Get the fert value
    const fertsList = ferts || [];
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

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex justify-between items-center gap-5 p-5 lg:flex-col sm:px-1"
      >
        <div className="grid grid-cols-5 xl:grid-cols-2 lg:grid-cols-1 items-end  gap-5 w-full md:gap-4 ">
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
                    !selectedDivisionId ||
                    selectedDivisionId === "" ||
                    emissionError ||
                    !emissions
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
                    !selectedEmissionId ||
                    selectedEmissionId === "" ||
                    applicationError ||
                    !applications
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
                    !selectedApplicationId ||
                    selectedApplicationId === "" ||
                    modelError ||
                    !models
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
                    !ferts
                  }
                >
                  <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                    <SelectValue placeholder="Select Fert Number" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="0">All</SelectItem>

                      {isFertLoading ? (
                        <SelectItem value="__loading__" disabled>
                          Loading...
                        </SelectItem>
                      ) : (
                        ferts &&
                        ferts.map((fert) => (
                          <SelectItem
                            key={fert.fert_id}
                            value={String(fert.fert_id)}
                          >
                            {fert.fert_no}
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
        {/* Submit button */}
        <Button
          type="submit"
          onClick={form.handleSubmit(onSubmit)}
          disabled={isSubmitDisabled}
          size={"lg"}
          className="mt-4 sm:w-full"
        >
          Search
        </Button>
      </form>
    </Form>
  );
};

export default Aggregate;
