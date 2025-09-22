// import { useEffect, useState } from "react";

// //Alert
// import toast from "react-hot-toast";

// //Routing
// import { useNavigate } from "react-router";

// //Form
// import { useForm } from "react-hook-form";

// //Validation
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";

// //UI Components
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";
// import { FormField, FormItem } from "@/components/ui/form";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// //Redux
// import {
//   usePostApplicationMutation,
//   usePostModelMutation,
// } from "@/redux/slice/api/global/globalApiSlice";
// // import ButtonLoader from "@/components/core/loader/buttonLoader";

// // Updated Form Schema
// const FormSchema = z.object({
//   division: z.string().optional(),
//   emission: z.string().optional(),
//   application: z.string().optional(),
//   model: z.string().optional(),
// });

// const VideoAnimatedContent = () => {
//   const navigate = useNavigate();

//   //API Calls
//   // const [
//   //   triggerGetDivisions,
//   //   { data: divisions = [], isLoading: isDivisionLoading },
//   // ] = useLazyGetDivisionQuery();
//   // const [postEmission, { data: emissions, isLoading: isEmissionLoading }] =
//   //   usePostEmissionMutation();

//   const [
//     postApplication,
//     { data: applications, isLoading: isApplicationLoading },
//   ] = usePostApplicationMutation();
//   const [postModel, { data: models, isLoading: isModelLoading }] =
//     usePostModelMutation();

//   // State for dropdown selections
//   const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(
//     null
//   );
//   const [selectedEmissionId, setSelectedEmissionId] = useState<string | null>(
//     null
//   );
//   const [selectedApplicationId, setSelectedApplicationId] = useState<
//     string | null
//   >(null);

//   // Get stored search selection from localStorage, if any
//   // const searchSelectedRaw = localStorage.getItem("searchSelection");
//   // const searchSelectedData = searchSelectedRaw
//   //   ? (() => {
//   //       const parsed = JSON.parse(searchSelectedRaw);
//   //       return {
//   //         ...parsed,
//   //         type: Array.isArray(parsed.type)
//   //           ? parsed.type[0]
//   //           : parsed.type ?? "chessis",
//   //       };
//   //     })()
//   //   : null;

//   // Determine current tab (default to "aggregate" if none)
//   // const tab = searchSelectedData?.tab ?? "aggregate";

//   // Initialize form with default values depending on tab
//   const form = useForm({
//     resolver: zodResolver(FormSchema),
//     defaultValues: {
//       division: "",
//       emission: "",
//       application: "",
//       model: "",
//     },
//   });

//   const selectedApplication = form.watch("application");

//   // useEffect(() => {
//   //   form.setValue("emission", "");
//   //   setSelectedEmissionId(null);
//   //   form.setValue("application", "");
//   //   setSelectedApplicationId(null);
//   //   form.setValue("model", "");
//   // }, [selectedDivision]);

//   // useEffect(() => {
//   //   form.setValue("application", "");
//   //   setSelectedApplicationId(null);
//   //   form.setValue("model", "");
//   // }, [selectedEmission]);

//   useEffect(() => {
//     form.setValue("model", "");
//   }, [selectedApplication]);

//   useEffect(() => {
//     form.setValue("division", "0");
//     form.setValue("emission", "0");
//     setSelectedDivisionId("0");
//     setSelectedEmissionId("0");
//   }, []);

//   useEffect(() => {
//     const fetch = async () => {
//       try {
//         await postApplication({
//           div_id: Number(selectedDivisionId),
//           emission_id: Number(selectedEmissionId),
//         }).unwrap();
//       } catch (error: any) {
//         toast.error(error.data.detail);
//       }
//     };

//     fetch();
//   }, []);

//   // Handles Division selection
//   // const handleDivisionChange = async (value: string) => {
//   //   form.setValue("division", value);
//   //   setSelectedDivisionId(value);
//   //   setSelectedEmissionId(null);
//   //   setSelectedApplicationId(null);

//   //   form.setValue("emission", "");
//   //   form.setValue("application", "");
//   //   form.setValue("model", "");

//   //   try {
//   //     if (value !== "all") {
//   //       await postEmission({ div_id: Number(value) }).unwrap();
//   //     }
//   //   } catch (error: any) {
//   //     toast.error(error.data.detail);
//   //   }
//   // };

//   // Handles Emission selection
//   // const handleEmissionChange = async (value: string) => {
//   //   form.setValue("emission", value);
//   //   setSelectedEmissionId(value);
//   //   form.setValue("application", "");
//   //   form.setValue("model", "");

//   //   try {
//   //     if (selectedDivisionId && value !== "all") {
//   //       await postApplication({
//   //         div_id: Number(selectedDivisionId),
//   //         emission_id: Number(value),
//   //       }).unwrap();
//   //     }
//   //   } catch (error: any) {
//   //     toast.error(error.data.detail);
//   //   }
//   // };

//   // Handles Application selection
//   const handleApplicationChange = async (value: string) => {
//     form.setValue("application", value);
//     setSelectedApplicationId(value);
//     form.setValue("model", "");

//     try {
//       if (selectedDivisionId && selectedEmissionId && value !== "all") {
//         await postModel({
//           div_id: Number(selectedDivisionId),
//           emission_id: Number(selectedEmissionId),
//           app_id: Number(value),
//         }).unwrap();
//       }
//     } catch (error: any) {
//       toast.error(error.data.detail);
//     }
//   };

//   // Handles Model selection
//   const handleModelChange = async (value: string) => {
//     form.setValue("model", value);

//     // try {
//     //   if (
//     //     selectedDivisionId &&
//     //     selectedEmissionId &&
//     //     selectedApplicationId &&
//     //     value !== "all"
//     //   ) {
//     //     await postFert({
//     //       div_id: Number(selectedDivisionId),
//     //       emission_id: Number(selectedEmissionId),
//     //       app_id: Number(selectedApplicationId),
//     //       model_id: Number(value),
//     //     }).unwrap();
//     //   }
//     // } catch (error: any) {
//     //   toast.error(error.data.detail);
//     // }
//   };

//   // Form submit handler
//   const onSubmit = async (data: z.infer<typeof FormSchema>) => {
//     localStorage.setItem(
//       "training_params",
//       JSON.stringify({
//         app_id: Number(data.application),
//         model_id: Number(data.model),
//       })
//     );

//     navigate("/animated-content-video");

//     form.reset();
//     setSelectedDivisionId(null);
//     setSelectedEmissionId(null);
//     setSelectedApplicationId(null);
//   };

//   // Disable search if any dropdown is empty
//   const isSubmitDisabled = !form.watch("application") || !form.watch("model");

//   return (
//     <Accordion
//       type="single"
//       collapsible
//       defaultValue="search-form"
//       className="w-full"
//     >
//       <AccordionItem
//         value="search-form"
//         className="w-full border rounded-md text-left cursor-pointer shadow-sm"
//       >
//         <AccordionTrigger className="w-full px-5 py-6 md:px-4 md:py-5 text-left cursor-pointer hover:no-underline">
//           <div>
//             <p>Select Model</p>
//           </div>
//         </AccordionTrigger>

//         <AccordionContent className="pb-0">
//           <div className="w-full flex justify-between items-center gap-5 px-5 pb-5 sm:pb-5 md:px-4 md:gap-4 sm:gap-3 lg:flex-col">
//             <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full ">
//               {/* Application Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="application"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Application type</p>
//                     <Select
//                       onValueChange={handleApplicationChange}
//                       value={field.value}
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Application" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value="0">All</SelectItem>
//                           {isApplicationLoading ? (
//                             <SelectItem value="__loading__" disabled>
//                               Loading...
//                             </SelectItem>
//                           ) : (
//                             applications &&
//                             applications.map((application) => (
//                               <SelectItem
//                                 key={application.app_id}
//                                 value={String(application.app_id)}
//                               >
//                                 {application.application_type}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                   </FormItem>
//                 )}
//               />

//               {/* Model Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="model"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Model</p>
//                     <Select
//                       onValueChange={handleModelChange}
//                       value={field.value}
//                       disabled={
//                         !selectedApplicationId || selectedApplicationId === ""
//                       }
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Model" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           {isModelLoading ? (
//                             <SelectItem value="__loading__" disabled>
//                               Loading...
//                             </SelectItem>
//                           ) : (
//                             models &&
//                             models.map((model) => (
//                               <SelectItem
//                                 key={model.model_id}
//                                 value={String(model.model_id)}
//                               >
//                                 {model.model_name}
//                               </SelectItem>
//                             ))
//                           )}
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                   </FormItem>
//                 )}
//               />
//             </div>
//           </div>

//           {/* Form Buttons */}
//           <div className="flex justify-end md:justify-center gap-4 px-10 py-5 md:gap-3 md:px-7 sm:px-5 md:py-3 bg-gray-100">
//             <Button
//               variant="outline"
//               type="reset"
//               onClick={() => {
//                 form.reset();
//                 setSelectedDivisionId(null);
//                 setSelectedEmissionId(null);
//                 setSelectedApplicationId(null);
//               }}
//             >
//               Reset
//             </Button>
//             <Button
//               type="submit"
//               onClick={form.handleSubmit(onSubmit)}
//               disabled={isSubmitDisabled}
//             >
//               Search
//               {/* {isLoading ? <ButtonLoader /> : "Search"} */}
//             </Button>
//           </div>
//         </AccordionContent>
//       </AccordionItem>
//     </Accordion>
//   );
// };

// export default VideoAnimatedContent;

import { useEffect, useState } from "react";

// Alert
import toast from "react-hot-toast";

// Routing
import { useNavigate } from "react-router";

// Form
import { useForm } from "react-hook-form";

// Validation
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// UI Components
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

// Redux
import {
  usePostApplicationMutation,
  usePostModelMutation,
} from "@/redux/slice/api/global/globalApiSlice";

// Validation schema
const FormSchema = z.object({
  division: z.string().optional(),
  emission: z.string().optional(),
  application: z.string().optional(),
  model: z.string().optional(),
});

const videoAnimatedContent = () => {
  const navigate = useNavigate();

  // Form setup
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      division: "",
      emission: "",
      application: "",
      model: "",
    },
  });

  // API hooks
  const [
    postApplication,
    { data: applications, isLoading: isApplicationLoading },
  ] = usePostApplicationMutation();
  const [postModel, { data: models, isLoading: isModelLoading }] =
    usePostModelMutation();

  // State
  const [selectedDivisionId, setSelectedDivisionId] = useState("0");
  const [selectedEmissionId, setSelectedEmissionId] = useState("0");
  const [selectedApplicationId, setSelectedApplicationId] = useState<
    string | null
  >(null);

  const selectedApplication = form.watch("application");
  const selectedModel = form.watch("model");

  // Initial fetch
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        await postApplication({
          div_id: Number(selectedDivisionId),
          emission_id: Number(selectedEmissionId),
        }).unwrap();
      } catch (error: any) {
        toast.error(error.data.detail);
      }
    };

    fetchApplications();
    form.setValue("division", "0");
    form.setValue("emission", "0");
  }, [form, postApplication]);

  // Reset model when application changes
  useEffect(() => {
    form.setValue("model", "");
  }, [selectedApplication, form]);

  // Handlers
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

  const handleModelChange = (value: string) => {
    form.setValue("model", value);
  };

  const handleReset = () => {
    form.reset();
    setSelectedDivisionId("0");
    setSelectedEmissionId("0");
    setSelectedApplicationId(null);
  };

  const handleSubmit = (data: z.infer<typeof FormSchema>) => {
    localStorage.setItem(
      "training_params",
      JSON.stringify({
        app_id: Number(data.application),
        model_id: Number(data.model),
      })
    );

    navigate("/animated-content-video");
    handleReset();
  };

  const isSubmitDisabled = !selectedApplication || !selectedModel;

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
        <AccordionTrigger className="w-full px-5 py-6 md:px-4 md:py-5 text-left hover:no-underline">
          <p>Select Model</p>
        </AccordionTrigger>

        <AccordionContent className="pb-0">
          <div className="w-full flex justify-between items-center gap-5 px-5 pb-5 md:px-4 lg:flex-col">
            <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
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
                            applications?.map((app) => (
                              <SelectItem
                                key={app.app_id}
                                value={String(app.app_id)}
                              >
                                {app.application_type}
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
                      disabled={!selectedApplicationId}
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {isModelLoading ? (
                            <SelectItem value="__loading__" disabled>
                              Loading...
                            </SelectItem>
                          ) : (
                            models?.map((model) => (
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
            <Button variant="outline" type="reset" onClick={handleReset}>
              Reset
            </Button>
            <Button
              type="submit"
              onClick={form.handleSubmit(handleSubmit)}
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

export default videoAnimatedContent;
