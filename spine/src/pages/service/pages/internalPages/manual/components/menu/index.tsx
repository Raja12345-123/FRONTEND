// import { useState } from "react";

// //Assets
// import plus from "@/assets/icons/accordionPlus.svg";
// import minus from "@/assets/icons/accordionMinus.svg";

// //UI Components
// import {
//   Accordion,
//   AccordionItem,
//   AccordionTrigger,
//   AccordionContent,
// } from "@/components/ui/accordion";

// //Types
// import { Topic, Subtopic, Manual } from "./types";

// //Redux
// import { useDispatch } from "react-redux";
// import { setManualPdf } from "@/redux/slice/state/service/serviceSlice";
// import {
//   useLazyGetServiceManualSubTopicsQuery,
//   useLazyGetServiceManualsQuery,
// } from "@/redux/slice/api/service/serviceApiSlice";

// const Menu = () => {
//   const dispatch = useDispatch();

//   // Get stored topics
//   const storedTopics = localStorage.getItem("serviceTopicsData");
//   const serviceTopicsData: Topic[] | null = storedTopics
//     ? JSON.parse(storedTopics)
//     : null;

//   // Lazy fetch subtopics
//   const [fetchSubTopics, { isFetching: subTopicsLoading }] =
//     useLazyGetServiceManualSubTopicsQuery();
//   // Lazy fetch manuals
//   const [fetchManuals, { isFetching: manualsLoading }] =
//     useLazyGetServiceManualsQuery();

//   // Internal States
//   const [openTopic, setOpenTopic] = useState<number | null>(null);
//   const [openSubtopic, setOpenSubtopic] = useState<number | null>(null);
//   const [currentTopicId, setCurrentTopicId] = useState<number | null>(null);
//   const [currentSubTopicId, setCurrentSubTopicId] = useState<number | null>(
//     null
//   );
//   const [selectedManualId, setSelectedManualId] = useState<number | null>(null);
//   const [localSubtopics, setLocalSubtopics] = useState<Subtopic[]>([]);
//   const [localManuals, setLocalManuals] = useState<Manual[]>([]);

//   // Handle topic accordion change
//   const onTopicChange = async (value: string) => {
//     const id = parseInt(value);
//     setOpenTopic(id);
//     if (!id || currentTopicId === id) return;
//     setCurrentTopicId(id);
//     setCurrentSubTopicId(null);
//     setOpenSubtopic(null);
//     setLocalManuals([]);
//     setLocalSubtopics([]);
//     try {
//       const res = await fetchSubTopics(id).unwrap();
//       setLocalSubtopics(res ?? []);
//     } catch {
//       setLocalSubtopics([]);
//     }
//   };

//   // Handle subtopic accordion change
//   const onSubTopicChange = async (value: string) => {
//     const id = parseInt(value);
//     setOpenSubtopic(id);
//     if (!id || currentSubTopicId === id) return;
//     setCurrentSubTopicId(id);
//     setLocalManuals([]);
//     try {
//       const res = await fetchManuals(id).unwrap();
//       setLocalManuals(res ?? []);
//     } catch {
//       setLocalManuals([]);
//     }
//   };

//   // Manual selection handler
//   const handleManualClick = (manual: any) => {
//     setSelectedManualId(manual);
//     dispatch(setManualPdf(manual));
//   };

//   return (
//     <div className="w-[20%] h-full border rounded-md overflow-y-auto p-3">
//       {/* Topics Accordion */}
//       <Accordion
//         type="single"
//         value={openTopic?.toString() ?? ""}
//         onValueChange={onTopicChange}
//         collapsible
//         className="space-y-2"
//       >
//         {serviceTopicsData?.map((topic) => {
//           const isTopicOpen = openTopic === topic.id;

//           return (
//             <AccordionItem
//               key={topic.id}
//               value={topic.id.toString()}
//               className="!border-b-0 rounded-md bg-input px-2 py-1"
//             >
//               {/* Topic Header */}
//               <AccordionTrigger className="p-3 text-sm font-bold flex justify-between items-center no-underline hover:no-underline [&>svg]:hidden cursor-pointer">
//                 <div className="w-full flex justify-between">
//                   {topic.name}
//                   <img
//                     src={isTopicOpen ? minus : plus}
//                     alt="toggle"
//                     className="w-5 h-5"
//                   />
//                 </div>
//               </AccordionTrigger>

//               {/* Subtopics Accordion */}
//               <AccordionContent className="p-0">
//                 <Accordion
//                   type="single"
//                   value={openSubtopic?.toString() ?? ""}
//                   onValueChange={onSubTopicChange}
//                   collapsible
//                 >
//                   {/* Subtopics Loading */}
//                   {subTopicsLoading ? (
//                     <p className="px-5 py-2 text-sm text-muted-foreground">
//                       Loading...
//                     </p>
//                   ) : localSubtopics.length > 0 ? (
//                     localSubtopics.map((subTopic) => {
//                       const isSubTopicOpen = openSubtopic === subTopic.id;

//                       return (
//                         <AccordionItem
//                           key={subTopic.id}
//                           value={subTopic.id.toString()}
//                           className="!border-b-0"
//                         >
//                           {/* Subtopic Header */}
//                           <AccordionTrigger className="py-2 px-5 text-sm font-medium flex justify-between items-center no-underline hover:no-underline [&>svg]:hidden cursor-pointer">
//                             <div className="w-full flex justify-between">
//                               {subTopic.name}
//                               <img
//                                 src={isSubTopicOpen ? minus : plus}
//                                 alt="toggle"
//                                 className="w-5 h-5"
//                               />
//                             </div>
//                           </AccordionTrigger>

//                           {/* Manuals List */}
//                           <AccordionContent className="bg-white rounded-sm border p-0 mx-5 mb-3">
//                             {/* Manuals Loading */}
//                             {manualsLoading ? (
//                               <p className="px-3 py-2 text-sm text-muted-foreground">
//                                 Loading...
//                               </p>
//                             ) : localManuals.length > 0 ? (
//                               localManuals.map((manual) => (
//                                 <div
//                                   key={manual.id}
//                                   onClick={(e) => {
//                                     e.stopPropagation();
//                                     handleManualClick(manual);
//                                   }}
//                                   className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-200 ${
//                                     selectedManualId === manual.id
//                                       ? "bg-blue-100 font-semibold"
//                                       : ""
//                                   }`}
//                                 >
//                                   {manual.name}
//                                 </div>
//                               ))
//                             ) : (
//                               <p className="px-3 py-2 text-sm text-muted-foreground">
//                                 No manuals available.
//                               </p>
//                             )}
//                           </AccordionContent>
//                         </AccordionItem>
//                       );
//                     })
//                   ) : (
//                     <p className="px-5 py-2 text-sm text-muted-foreground">
//                       No subtopics available.
//                     </p>
//                   )}
//                 </Accordion>
//               </AccordionContent>
//             </AccordionItem>
//           );
//         })}
//       </Accordion>
//     </div>
//   );
// };

// export default Menu;

import { useState } from "react";

//Assets
import plus from "@/assets/icons/accordionPlus.svg";
import minus from "@/assets/icons/accordionMinus.svg";

//UI Components
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

//Types
import { Aggregate, Manual } from "./types";

//Redux
import { useDispatch } from "react-redux";
import { setManualPdf } from "@/redux/slice/state/service/serviceSlice";
import { usePostChildAggregatesMutation } from "@/redux/slice/api/service/serviceApiSlice";

const Menu = () => {
  const dispatch = useDispatch();

  // Get stored topics
  const storedAggregates = localStorage.getItem(
    "serviceAggregateSearchResponse"
  );
  const serviceAggregatData: Aggregate[] | null = storedAggregates
    ? JSON.parse(storedAggregates)
    : null;

  const localData = localStorage.getItem("service_aggregate_params");

  const [fetchChildAggregate, { isLoading: childAggregateLoading }] =
    usePostChildAggregatesMutation();

  // Internal States
  const [openAggregate, setOpenAggregate] = useState<number | null>(null);
  const [openChildAggregate, setOpenChildAggregate] = useState<number | null>(
    null
  );
  const [openSubChildAggregate, setOpenSubChildAggregate] = useState<
    number | null
  >(null);

  const [currentAggregateId, setCurrentAggregateId] = useState<number | null>(
    null
  );
  const [currentChildAggregateId, setCurrentChildAggregateId] = useState<
    number | null
  >(null);
  const [currentSubChildAggregateId, setCurrentSubChildAggregateId] = useState<
    number | null
  >(null);
  const [selectedPdf, setSelectedPdf] = useState<Manual | null>(null);

  console.log(selectedPdf);

  const [localChildAggregate, setLocalChildAggregate] = useState<Manual[]>([]);
  const [localSubChildAggregate, setLocalSubChildAggregate] = useState<
    Manual[]
  >([]);
  const [localSubSubChildAggregate, setLocalSubSubChildAggregate] = useState<
    Manual[]
  >([]);

  console.log(localSubSubChildAggregate);

  // PDF files for different levels
  const [pdfFiles, setPdfFiles] = useState<Manual[]>([]);
  const [childPdfFiles, setChildPdfFiles] = useState<Manual[]>([]);
  const [subChildPdfFiles, setSubChildPdfFiles] = useState<Manual[]>([]);

  // Handle aggregate accordion change
  const onAggregateChange = async (value: string) => {
    const id = parseInt(value);
    setOpenAggregate(id);
    if (!id || currentAggregateId === id) return;

    setCurrentAggregateId(id);
    setCurrentChildAggregateId(null);
    setCurrentSubChildAggregateId(null);
    setOpenChildAggregate(null);
    setOpenSubChildAggregate(null);
    setLocalChildAggregate([]);
    setLocalSubChildAggregate([]);
    setLocalSubSubChildAggregate([]);
    setPdfFiles([]);
    setChildPdfFiles([]);
    setSubChildPdfFiles([]);

    if (localData) {
      const parsedData = JSON.parse(localData);
      try {
        const res = await fetchChildAggregate({
          div_id: parsedData.div_id,
          emission_id: parsedData.emission_id,
          app_id: parsedData.app_id,
          model_id: parsedData.model_id,
          parent_shop_id: id,
        }).unwrap();

        const manuals = res.manuals;
        console.log(manuals);

        if (!manuals || manuals.length === 0) return;

        const hasLeaf = manuals.some((item: any) => item.is_leaf);
        const hasChildren = manuals.some((item: any) => !item.is_leaf);

        if (hasLeaf && !hasChildren) {
          // Only PDFs
          setPdfFiles(manuals);
          setLocalChildAggregate([]);
        } else {
          // Show child aggregates
          setLocalChildAggregate(manuals);
          setPdfFiles([]);
        }
      } catch (error) {
        console.error("Error fetching child aggregates:", error);
        setLocalChildAggregate([]);
      }
    }
  };

  // Handle child aggregate accordion change
  const onChildAggregateChange = async (value: string) => {
    const id = parseInt(value);
    setOpenChildAggregate(id);
    if (!id || currentChildAggregateId === id) return;

    setCurrentChildAggregateId(id);
    setCurrentSubChildAggregateId(null);
    setOpenSubChildAggregate(null);
    setLocalSubChildAggregate([]);
    setLocalSubSubChildAggregate([]);
    setChildPdfFiles([]);
    setSubChildPdfFiles([]);

    if (localData) {
      const parsedData = JSON.parse(localData);
      try {
        const res = await fetchChildAggregate({
          div_id: parsedData.div_id,
          emission_id: parsedData.emission_id,
          app_id: parsedData.app_id,
          model_id: parsedData.model_id,
          parent_shop_id: id,
        }).unwrap();

        const manuals = res.manuals;

        if (!manuals || manuals.length === 0) return;

        const hasLeaf = manuals.some((item: any) => item.is_leaf);
        const hasChildren = manuals.some((item: any) => !item.is_leaf);

        if (hasLeaf && !hasChildren) {
          // Only PDFs
          setChildPdfFiles(manuals);
          setLocalSubChildAggregate([]);
        } else {
          // Show sub child aggregates
          setLocalSubChildAggregate(manuals);
          setChildPdfFiles([]);
        }
      } catch (error) {
        console.error("Error fetching sub child aggregates:", error);
        setLocalSubChildAggregate([]);
      }
    }
  };

  // Handle sub child aggregate accordion change
  const onSubChildAggregateChange = async (value: string) => {
    const id = parseInt(value);
    setOpenSubChildAggregate(id);
    if (!id || currentSubChildAggregateId === id) return;

    setCurrentSubChildAggregateId(id);
    setLocalSubSubChildAggregate([]);
    setSubChildPdfFiles([]);

    if (localData) {
      const parsedData = JSON.parse(localData);
      try {
        const res = await fetchChildAggregate({
          div_id: parsedData.div_id,
          emission_id: parsedData.emission_id,
          app_id: parsedData.app_id,
          model_id: parsedData.model_id,
          parent_shop_id: id,
        }).unwrap();

        const manuals = res.manuals;

        if (!manuals || manuals.length === 0) return;

        const hasLeaf = manuals.some((item: any) => item.is_leaf);
        const hasChildren = manuals.some((item: any) => !item.is_leaf);

        if (hasLeaf && !hasChildren) {
          // Only PDFs
          setSubChildPdfFiles(manuals);
          setLocalSubSubChildAggregate([]);
        } else {
          // Show more nested aggregates if needed
          setLocalSubSubChildAggregate(manuals);
          setSubChildPdfFiles([]);
        }
      } catch (error) {
        console.error("Error fetching sub sub child aggregates:", error);
        setLocalSubSubChildAggregate([]);
      }
    }
  };

  // Manual selection handler
  const handlePdfClick = (pdf: Manual) => {
    setSelectedPdf(pdf);
    dispatch(setManualPdf(pdf));
  };

  return (
    <div className="w-[25%] h-full border rounded-md overflow-y-auto p-3 md:w-full">
      {/* Aggregate Accordion */}
      <Accordion
        type="single"
        value={openAggregate?.toString() ?? ""}
        onValueChange={onAggregateChange}
        collapsible
        className="space-y-2"
      >
        {serviceAggregatData?.map((aggregate) => {
          const isAggregateOpen = openAggregate === aggregate.aggregate_id;

          return (
            <AccordionItem
              key={aggregate.aggregate_id}
              value={aggregate.aggregate_id.toString()}
              className="!border-b-0 rounded-md bg-input px-2 py-1"
            >
              {/* Aggregate Header */}
              <AccordionTrigger className="p-3 text-sm font-bold flex justify-between items-center no-underline hover:no-underline [&>svg]:hidden cursor-pointer sm:text-sm">
                <div className="w-full flex justify-between">
                  {aggregate.aggregate_name}
                  <img
                    src={isAggregateOpen ? minus : plus}
                    alt="toggle"
                    className="w-5 h-5 sm:w-4 sm:h-4"
                  />
                </div>
              </AccordionTrigger>

              {/* Child Aggregate Content */}
              <AccordionContent className="p-0">
                {childAggregateLoading ? (
                  <p className="px-5 py-2 text-sm text-muted-foreground sm:text-xs">
                    Loading...
                  </p>
                ) : localChildAggregate.length > 0 ? (
                  <Accordion
                    type="single"
                    value={openChildAggregate?.toString() ?? ""}
                    onValueChange={onChildAggregateChange}
                    collapsible
                  >
                    {localChildAggregate.map((childAggregate) => {
                      const isChildAggregateOpen =
                        openChildAggregate === childAggregate.shop_id;

                      return (
                        <AccordionItem
                          key={childAggregate.shop_id}
                          value={childAggregate.shop_id?.toString()}
                          className="!border-b-0"
                        >
                          {/* Child Aggregate Header */}
                          <AccordionTrigger className="py-2 px-5 text-sm font-medium flex justify-between items-center no-underline hover:no-underline [&>svg]:hidden cursor-pointer sm:text-xs">
                            <div className="w-full flex justify-between">
                              {childAggregate.agg_name}
                              <img
                                src={isChildAggregateOpen ? minus : plus}
                                alt="toggle"
                                className="w-5 h-5 sm:w-4 sm:h-4"
                              />
                            </div>
                          </AccordionTrigger>

                          {/* Sub Child Aggregate Content */}
                          <AccordionContent className="p-0">
                            {localSubChildAggregate.length > 0 ? (
                              <Accordion
                                type="single"
                                value={openSubChildAggregate?.toString() ?? ""}
                                onValueChange={onSubChildAggregateChange}
                                collapsible
                              >
                                {localSubChildAggregate.map(
                                  (subChildAggregate) => {
                                    const isSubChildAggregateOpen =
                                      openSubChildAggregate ===
                                      subChildAggregate.shop_id;

                                    return (
                                      <AccordionItem
                                        key={subChildAggregate.shop_id}
                                        value={subChildAggregate.shop_id?.toString()}
                                        className="!border-b-0"
                                      >
                                        {/* Sub Child Aggregate Header */}
                                        <AccordionTrigger className="py-2 px-7 text-sm font-medium flex justify-between items-center no-underline hover:no-underline [&>svg]:hidden cursor-pointer sm:text-xs">
                                          <div className="w-full flex justify-between">
                                            {subChildAggregate.agg_name}
                                            <img
                                              src={
                                                isSubChildAggregateOpen
                                                  ? minus
                                                  : plus
                                              }
                                              alt="toggle"
                                              className="w-5 h-5 sm:w-4 sm:h-4"
                                            />
                                          </div>
                                        </AccordionTrigger>

                                        {/* Sub Child Aggregate Content */}
                                        <AccordionContent className="p-0">
                                          {subChildPdfFiles.length > 0 ? (
                                            subChildPdfFiles.map((pdf) => (
                                              <div
                                                key={
                                                  pdf.pdf_file_unique_number ||
                                                  pdf.shop_id
                                                }
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handlePdfClick(pdf);
                                                }}
                                                className="px-9 py-2 text-sm cursor-pointer hover:bg-gray-200 sm:text-xs"
                                              >
                                                {pdf.agg_name}
                                              </div>
                                            ))
                                          ) : (
                                            <p className="px-9 py-2 text-sm text-muted-foreground sm:text-xs">
                                              No PDFs available.
                                            </p>
                                          )}
                                        </AccordionContent>
                                      </AccordionItem>
                                    );
                                  }
                                )}
                              </Accordion>
                            ) : childPdfFiles.length > 0 ? (
                              childPdfFiles.map((pdf) => (
                                <div
                                  key={
                                    pdf.pdf_file_unique_number || pdf.shop_id
                                  }
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handlePdfClick(pdf);
                                  }}
                                  className="px-7 py-2 text-sm cursor-pointer hover:bg-gray-200 sm:text-xs"
                                >
                                  {pdf.agg_name}
                                </div>
                              ))
                            ) : (
                              <p className="px-7 py-2 text-sm text-muted-foreground sm:text-xs">
                                No sub child aggregates available.
                              </p>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                ) : pdfFiles.length > 0 ? (
                  pdfFiles.map((pdf) => (
                    <div
                      key={pdf.pdf_file_unique_number || pdf.shop_id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePdfClick(pdf);
                      }}
                      className="px-5 py-2 text-sm cursor-pointer hover:bg-gray-200 sm:text-xs"
                    >
                      {pdf.agg_name}
                    </div>
                  ))
                ) : (
                  <p className="px-5 py-2 text-sm text-muted-foreground sm:text-xs">
                    No child aggregates available.
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default Menu;
