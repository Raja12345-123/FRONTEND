// import { useEffect, useState } from "react";

// //Alert
// import toast from "react-hot-toast";

// //Routing
// // import { useNavigate } from "react-router";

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
// import { useNavigate } from "react-router-dom";

// //Redux
// // import {
// //   useGetDivisionQuery,
// //   usePostEmissionMutation,
// //   usePostApplicationMutation,
// //   usePostModelMutation,
// //   usePostAggregateMutation,
// // } from "@/redux/slice/api/global/globalApiSlice";

// // Static Data
// const divisions = [
//   { div_id: 1, div_name: "Domestic" },
//   { div_id: 2, div_name: "International" },
//   { div_id: 3, div_name: "Commercial" },
// ];
// const emissions = [
//   { div_id: 1, emission_id: 1, emission_type: "BS1" },
//   { div_id: 1, emission_id: 2, emission_type: "BS3" },
//   { div_id: 1, emission_id: 3, emission_type: "BS4" },
//   { div_id: 1, emission_id: 4, emission_type: "BS6" },
//   { div_id: 2, emission_id: 5, emission_type: "Euro 4" },
//   { div_id: 2, emission_id: 6, emission_type: "Euro 6" },
//   { div_id: 3, emission_id: 7, emission_type: "Tier 4" },
// ];
// const applications = [
//   { div_id: 1, emission_id: 4, app_id: 1, application_type: "Pro 6000" },
//   { div_id: 1, emission_id: 4, app_id: 2, application_type: "Pro 3000" },
//   { div_id: 2, emission_id: 5, app_id: 3, application_type: "Elite 5000" },
//   { div_id: 3, emission_id: 7, app_id: 4, application_type: "Heavy Duty 8000" },
// ];
// const operator = [
//   {
//     div_id: 1,
//     emission_id: 4,
//     app_id: 1,
//     operator_id: 1,
//     operator_name: "Pro 6048",
//   },
//   {
//     div_id: 1,
//     emission_id: 4,
//     app_id: 1,
//     operator_id: 2,
//     operator_name: "Pro 6048XP",
//   },
//   {
//     div_id: 1,
//     emission_id: 4,
//     app_id: 1,
//     operator_id: 3,
//     operator_name: "Pro 6048T",
//   },
//   {
//     div_id: 1,
//     emission_id: 4,
//     app_id: 1,
//     operator_id: 4,
//     operator_name: "Pro 6055XP",
//   },
//   {
//     div_id: 2,
//     emission_id: 5,
//     app_id: 3,
//     operator_id: 5,
//     operator_name: "Elite 5040",
//   },
//   {
//     div_id: 3,
//     emission_id: 7,
//     app_id: 4,
//     operator_id: 6,
//     operator_name: "HD 8040",
//   },
// ];

// // const aggregates = [
// //   {
// //     div_id: 1,
// //     emission_id: 4,
// //     app_id: 1,
// //     model_id: 1,
// //     aggregate_id: 1,
// //     aggregate_name: "00-GENERAL INFORMATION",
// //   },
// //   {
// //     div_id: 1,
// //     emission_id: 4,
// //     app_id: 1,
// //     model_id: 1,
// //     aggregate_id: 3,
// //     aggregate_name: "02-ENGINE",
// //   },
// //   {
// //     div_id: 1,
// //     emission_id: 4,
// //     app_id: 1,
// //     model_id: 2,
// //     aggregate_id: 27,
// //     aggregate_name: "02-ENGINE VIDEOS",
// //   },
// // ];

// // Updated Form Schema
// const FormSchema = z.object({
//   division: z.string().optional(),
//   emission: z.string().optional(),
//   application: z.string().optional(),
//   operator: z.string().optional(),
// });

// const OperatorManual = () => {
//   const navigate = useNavigate();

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
//   const [selectedOperatorId, setSelectedOperatorId] = useState<string | null>(
//     null
//   );

//   console.log(selectedOperatorId);

//   // Get stored search selection from localStorage, if any
//   const searchSelectedRaw = localStorage.getItem("searchSelection");
//   const searchSelectedData = searchSelectedRaw
//     ? (() => {
//         const parsed = JSON.parse(searchSelectedRaw);
//         return {
//           ...parsed,
//           type: Array.isArray(parsed.type)
//             ? parsed.type[0]
//             : parsed.type ?? "chessis",
//         };
//       })()
//     : null;

//   // Determine current tab (default to "aggregate" if none)
//   // const tab = searchSelectedData?.tab ?? "aggregate";

//   // Initialize form with default values depending on tab
//   const form = useForm({
//     resolver: zodResolver(FormSchema),
//     defaultValues: {
//       division: searchSelectedData?.division ?? "",
//       emission: searchSelectedData?.emission ?? "",
//       application: searchSelectedData?.application ?? "",
//       operator: searchSelectedData?.model ?? "",
//     },
//   });

//   const selectedDivision = form.watch("division");
//   const selectedEmission = form.watch("emission");
//   const selectedApplication = form.watch("application");

//   useEffect(() => {
//     form.setValue("emission", "");
//     setSelectedEmissionId(null);
//     form.setValue("application", "");
//     setSelectedApplicationId(null);
//     form.setValue("operator", "");
//     setSelectedOperatorId(null);
//   }, [selectedDivision]);

//   useEffect(() => {
//     form.setValue("application", "");
//     setSelectedApplicationId(null);
//     form.setValue("operator", "");
//     setSelectedOperatorId(null);
//   }, [selectedEmission]);

//   useEffect(() => {
//     form.setValue("operator", "");
//     setSelectedOperatorId(null);
//   }, [selectedApplication]);

//   // Form submit handler
//   const onSubmit = async (data: z.infer<typeof FormSchema>) => {
//     console.log(data);
//     try {
//       form.reset();
//       setSelectedDivisionId(null);
//       setSelectedEmissionId(null);
//       setSelectedApplicationId(null);
//       setSelectedOperatorId(null);
//       navigate("/shop-manual/pdf");
//     } catch (error: any) {
//       toast.error(error?.data?.detail || "Search failed");
//     }
//   };

//   // Filter options based on selections
//   const filteredEmissions = selectedDivisionId
//     ? emissions.filter(
//         (e) =>
//           selectedDivisionId === "all" ||
//           e.div_id === parseInt(selectedDivisionId)
//       )
//     : [];

//   const filteredApplications =
//     selectedDivisionId && selectedEmissionId
//       ? applications.filter(
//           (a) =>
//             (selectedDivisionId === "all" ||
//               a.div_id === parseInt(selectedDivisionId)) &&
//             (selectedEmissionId === "all" ||
//               a.emission_id === parseInt(selectedEmissionId))
//         )
//       : [];

//   const filteredOperator =
//     selectedDivisionId && selectedEmissionId && selectedApplicationId
//       ? operator.filter(
//           (m) =>
//             (selectedDivisionId === "all" ||
//               m.div_id === parseInt(selectedDivisionId)) &&
//             (selectedEmissionId === "all" ||
//               m.emission_id === parseInt(selectedEmissionId)) &&
//             (selectedApplicationId === "all" ||
//               m.app_id === parseInt(selectedApplicationId))
//         )
//       : [];

//   // Disable search if any dropdown is empty
//   const isSubmitDisabled =
//     !form.watch("division") ||
//     !form.watch("emission") ||
//     !form.watch("application") ||
//     !form.watch("operator");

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
//               {/* Division Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="division"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Division</p>
//                     <Select
//                       onValueChange={(value) => {
//                         field.onChange(value);
//                         setSelectedDivisionId(value);
//                         setSelectedEmissionId(null);
//                         setSelectedApplicationId(null);
//                         setSelectedOperatorId(null);

//                         form.setValue("emission", "");
//                         form.setValue("application", "");
//                         form.setValue("operator", "");
//                       }}
//                       value={field.value}
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Division" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value="all">All</SelectItem>
//                           {divisions.map((division) => (
//                             <SelectItem
//                               key={division.div_id}
//                               value={String(division.div_id)}
//                             >
//                               {division.div_name}
//                             </SelectItem>
//                           ))}
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                   </FormItem>
//                 )}
//               />

//               {/* Emission Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="emission"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Emission</p>
//                     <Select
//                       onValueChange={(value) => {
//                         field.onChange(value);
//                         setSelectedEmissionId(value);
//                         form.setValue("application", "");
//                       }}
//                       value={field.value}
//                       disabled={
//                         !selectedDivisionId || selectedDivisionId === ""
//                       }
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Emission" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value="all">All</SelectItem>
//                           {filteredEmissions.map((emission) => (
//                             <SelectItem
//                               key={emission.emission_id}
//                               value={String(emission.emission_id)}
//                             >
//                               {emission.emission_type}
//                             </SelectItem>
//                           ))}
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                   </FormItem>
//                 )}
//               />

//               {/* Application Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="application"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Application type</p>
//                     <Select
//                       onValueChange={(value) => {
//                         field.onChange(value);
//                         setSelectedApplicationId(value);
//                         form.setValue("operator", "");
//                       }}
//                       value={field.value}
//                       disabled={
//                         !selectedEmissionId || selectedEmissionId === ""
//                       }
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Application" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value="all">All</SelectItem>
//                           {filteredApplications.map((app) => (
//                             <SelectItem
//                               key={app.app_id}
//                               value={String(app.app_id)}
//                             >
//                               {app.application_type}
//                             </SelectItem>
//                           ))}
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                   </FormItem>
//                 )}
//               />

//               {/* Operator Dropdown */}
//               <FormField
//                 control={form.control}
//                 name="operator"
//                 render={({ field }) => (
//                   <FormItem>
//                     <p className="text-xs text-gray-500">Operator</p>
//                     <Select
//                       onValueChange={(value) => {
//                         field.onChange(value);
//                         setSelectedOperatorId(value);
//                       }}
//                       value={field.value}
//                       disabled={
//                         !selectedApplicationId || selectedApplicationId === ""
//                       }
//                     >
//                       <SelectTrigger className="w-full px-5 py-6 border-gray-400">
//                         <SelectValue placeholder="Select Operator" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value="all">All</SelectItem>
//                           {filteredOperator.map((operator) => (
//                             <SelectItem
//                               key={operator.operator_id}
//                               value={String(operator.operator_id)}
//                             >
//                               {operator.operator_name}
//                             </SelectItem>
//                           ))}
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
//                 setSelectedOperatorId(null);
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
//             </Button>
//           </div>
//         </AccordionContent>
//       </AccordionItem>
//     </Accordion>
//   );
// };

// export default OperatorManual;

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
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

// Type Definitions
interface Division {
  div_id: number;
  div_name: string;
}

interface Emission {
  div_id: number;
  emission_id: number;
  emission_type: string;
}

interface Application {
  div_id: number;
  emission_id: number;
  app_id: number;
  application_type: string;
}

interface Operator {
  div_id: number;
  emission_id: number;
  app_id: number;
  operator_id: number;
  operator_name: string;
}

// Static Data
const divisions: Division[] = [
  { div_id: 1, div_name: "Domestic" },
  { div_id: 2, div_name: "Export" },
  { div_id: 3, div_name: "Non Auto" },
];

const emissions: Emission[] = [
  { div_id: 1, emission_id: 1, emission_type: "BS1" },
  { div_id: 1, emission_id: 2, emission_type: "BS3" },
  { div_id: 1, emission_id: 3, emission_type: "BS4" },
  { div_id: 1, emission_id: 4, emission_type: "BS6" },
  { div_id: 2, emission_id: 5, emission_type: "Euro 4" },
  { div_id: 2, emission_id: 6, emission_type: "Euro 6" },
  { div_id: 3, emission_id: 7, emission_type: "Tier 4" },
];

const applications: Application[] = [
  // { div_id: 1, emission_id: 4, app_id: 1, application_type: "Pro 6000" },
  { div_id: 1, emission_id: 4, app_id: 2, application_type: "Pro 3000" },
  { div_id: 2, emission_id: 5, app_id: 3, application_type: "Elite 5000" },
  { div_id: 3, emission_id: 7, app_id: 4, application_type: "Heavy Duty 8000" },
];

const operator: Operator[] = [
  {
    div_id: 1,
    emission_id: 4,
    app_id: 1,
    operator_id: 1,
    operator_name: "Pro 6048",
  },
  {
    div_id: 1,
    emission_id: 4,
    app_id: 1,
    operator_id: 2,
    operator_name: "Pro 6048XP",
  },
  {
    div_id: 1,
    emission_id: 4,
    app_id: 1,
    operator_id: 3,
    operator_name: "Pro 6048T",
  },
  {
    div_id: 1,
    emission_id: 4,
    app_id: 1,
    operator_id: 4,
    operator_name: "Pro 6055XP",
  },
  {
    div_id: 2,
    emission_id: 5,
    app_id: 3,
    operator_id: 5,
    operator_name: "Elite 5040",
  },
  {
    div_id: 1,
    emission_id: 4,
    app_id: 2,
    operator_id: 6,
    operator_name: "pro 3019",
  },
];

// HTML file URLs for each operator
const operatorHTMLFiles: Record<number, string> = {
  1: "/6048_SM_Transmission/6048_SM/Service_Manual/Responsive_HTML5/index.html", // Pro 6048
  2: "/manuals/pro-6048xp/index.html", // Pro 6048XP
  3: "/manuals/pro-6048t/index.html", // Pro 6048T
  4: "/manuals/pro-6055xp/index.html", // Pro 6055XP
  5: "/manuals/elite-5040/index.html", // Elite 5040
  6: "/3019_OM/Responsive_HTML5/index.html", // pro 3091
};

const FormSchema = z.object({
  division: z.string().min(1, "Division is required"),
  emission: z.string().min(1, "Emission is required"),
  application: z.string().min(1, "Application is required"),
  operator: z.string().min(1, "Operator is required"),
});

type FormData = z.infer<typeof FormSchema>;

const OperatorManual = () => {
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
  const [selectedOperatorId, setSelectedOperatorId] = useState<string | null>(
    null
  );

  console.log(selectedOperatorId);

  // Manual display states
  const [showManual, setShowManual] = useState<boolean>(false);
  const [manualUrl, setManualUrl] = useState<string | null>(null);
  const [selectedOperatorName, setSelectedOperatorName] = useState<string>("");

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      division: "",
      emission: "",
      application: "",
      operator: "",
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
    form.setValue("operator", "");
    setSelectedOperatorId(null);
  }, [selectedDivision, form]);

  useEffect(() => {
    form.setValue("application", "");
    setSelectedApplicationId(null);
    form.setValue("operator", "");
    setSelectedOperatorId(null);
  }, [selectedEmission, form]);

  useEffect(() => {
    form.setValue("operator", "");
    setSelectedOperatorId(null);
  }, [selectedApplication, form]);

  // Form submit handler
  const onSubmit = async (data: FormData) => {
    const operatorId = parseInt(data.operator);
    const operatorInfo = operator.find((op) => op.operator_id === operatorId);
    const htmlUrl = operatorHTMLFiles[operatorId] || operatorHTMLFiles[1]; // fallback to Pro 6048

    setManualUrl(htmlUrl);
    setSelectedOperatorName(operatorInfo?.operator_name || "Unknown Operator");
    setShowManual(true);
  };

  const handleReset = () => {
    form.reset();
    setSelectedDivisionId(null);
    setSelectedEmissionId(null);
    setSelectedApplicationId(null);
    setSelectedOperatorId(null);
    setShowManual(false);
    setManualUrl(null);
    setSelectedOperatorName("");
  };

  const handleBackToSearch = () => {
    setShowManual(false);
    setManualUrl(null);
    setSelectedOperatorName("");
  };

  // Filter options based on selections
  const filteredEmissions = selectedDivisionId
    ? emissions.filter(
        (e) =>
          selectedDivisionId === "all" ||
          e.div_id === parseInt(selectedDivisionId)
      )
    : [];

  const filteredApplications =
    selectedDivisionId && selectedEmissionId
      ? applications.filter(
          (a) =>
            (selectedDivisionId === "all" ||
              a.div_id === parseInt(selectedDivisionId)) &&
            (selectedEmissionId === "all" ||
              a.emission_id === parseInt(selectedEmissionId))
        )
      : [];

  const filteredOperator =
    selectedDivisionId && selectedEmissionId && selectedApplicationId
      ? operator.filter(
          (m) =>
            (selectedDivisionId === "all" ||
              m.div_id === parseInt(selectedDivisionId)) &&
            (selectedEmissionId === "all" ||
              m.emission_id === parseInt(selectedEmissionId)) &&
            (selectedApplicationId === "all" ||
              m.app_id === parseInt(selectedApplicationId))
        )
      : [];

  const isSubmitDisabled =
    !form.watch("division") ||
    !form.watch("emission") ||
    !form.watch("application") ||
    !form.watch("operator");

  // Direct HTML Viewer Component
  const DirectHTMLViewer = () => {
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    const handleIframeLoad = () => {
      setLoading(false);
    };

    const handleIframeError = () => {
      setError("Failed to load manual. Please try again or contact support.");
      setLoading(false);
    };

    if (!manualUrl) {
      return (
        <div className="w-full border rounded-md text-xl font-semibold flex justify-center items-center h-[70vh]">
          No manual selected
        </div>
      );
    }

    return (
      <div className="flex flex-col w-full h-full">
        <div className="flex justify-between items-center py-3 px-1 border-b">
          <div className="text-lg font-semibold">
            Manual - {selectedOperatorName}
          </div>
          <Button onClick={handleBackToSearch} variant="outline" size="sm">
            Back to Search
          </Button>
        </div>

        {error ? (
          <div className="w-full border rounded-md text-xl font-semibold flex flex-col justify-center items-center h-[70vh] space-y-4">
            <div className="text-red-500">{error}</div>
            <Button
              onClick={() => {
                setError("");
                setLoading(true);
              }}
              variant="outline"
            >
              Retry
            </Button>
          </div>
        ) : (
          <div className="w-full h-[80vh] border rounded-md bg-white relative">
            {loading && (
              <div className="absolute inset-0 flex justify-center items-center bg-gray-100 rounded-md">
                <div className="text-lg">Loading manual...</div>
              </div>
            )}
            <iframe
              src={manualUrl}
              className="w-full h-full rounded-md"
              frameBorder="0"
              title={`${selectedOperatorName} Manual`}
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        )}
      </div>
    );
  };

  // Show manual if form was submitted
  if (showManual) {
    return (
      <div className="w-full space-y-4">
        <DirectHTMLViewer />
      </div>
    );
  }

  // Show search form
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
            <div className="grid grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-5 w-full">
              {/* Division Dropdown */}
              <FormField
                control={form.control}
                name="division"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Division</p>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedDivisionId(value);
                        setSelectedEmissionId(null);
                        setSelectedApplicationId(null);
                        setSelectedOperatorId(null);

                        form.setValue("emission", "");
                        form.setValue("application", "");
                        form.setValue("operator", "");
                      }}
                      value={field.value}
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Division" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">All</SelectItem>
                          {divisions.map((division) => (
                            <SelectItem
                              key={division.div_id}
                              value={String(division.div_id)}
                            >
                              {division.div_name}
                            </SelectItem>
                          ))}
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
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedEmissionId(value);
                        form.setValue("application", "");
                      }}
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
                          <SelectItem value="all">All</SelectItem>
                          {filteredEmissions.map((emission) => (
                            <SelectItem
                              key={emission.emission_id}
                              value={String(emission.emission_id)}
                            >
                              {emission.emission_type}
                            </SelectItem>
                          ))}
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
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedApplicationId(value);
                        form.setValue("operator", "");
                      }}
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
                          <SelectItem value="all">All</SelectItem>
                          {filteredApplications.map((app) => (
                            <SelectItem
                              key={app.app_id}
                              value={String(app.app_id)}
                            >
                              {app.application_type}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              {/* Operator Dropdown */}
              <FormField
                control={form.control}
                name="operator"
                render={({ field }) => (
                  <FormItem>
                    <p className="text-xs text-gray-500">Operator</p>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedOperatorId(value);
                      }}
                      value={field.value}
                      disabled={
                        !selectedApplicationId || selectedApplicationId === ""
                      }
                    >
                      <SelectTrigger className="w-full px-5 py-6 border-gray-400">
                        <SelectValue placeholder="Select Operator" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="all">All</SelectItem>
                          {filteredOperator.map((operator) => (
                            <SelectItem
                              key={operator.operator_id}
                              value={String(operator.operator_id)}
                            >
                              {operator.operator_name}
                            </SelectItem>
                          ))}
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

export default OperatorManual;
