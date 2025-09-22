import { useState } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";

import { OperationFlags } from "@/redux/slice/state/parts/types";
import Menu from "../../../menu";
import Cut from "../../../menu/component/cut";
import Operator from "../operator";

// Constants
const allowedApplicationOperations: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isEditStructure",
  "isCut",
  "isMove",
  "isPaste",
  "isCopy",
];

const defaultEnabledOps: (keyof OperationFlags)[] = [];

const applicationData = [
  {
    app_id: 1,
    application_type: "Pro 6000",
  },
  {
    app_id: 2,
    application_type: "Pro 3000",
  },
];

const Application = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel, enabledOperationsByLevel } =
    useSelector((state: RootState) => state.service);

  // const applicationOps = operationsByLevel.application;
  const enabledApplicationOperations =
    enabledOperationsByLevel.application?.length > 0
      ? enabledOperationsByLevel.application
      : defaultEnabledOps;

  const [openApplication, setOpenApplication] = useState<string>("");

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps as OperationFlags).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  const handleApplicationToggle = (val: string | undefined) => {
    if (isAnyOperationActive) return;

    setOpenApplication(val || "");

    if (val) {
      const id = Number(val.replace("application-", ""));
      const selectedApplication = applicationData.find((a) => a.app_id === id);
      if (selectedApplication) {
        dispatch(setSelectedLevel("application"));
        dispatch(setSelectedItem(selectedApplication));
        dispatch(
          setStructure({
            ...structure,
            application: { ...selectedApplication },
          })
        );
      }
    } else {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("emission"));
      dispatch(
        setStructure({
          ...structure,
          application: {},
          model: {},
          aggregate: {},
          child: {},
          subChild: {},
        })
      );
    }
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        value={openApplication}
        onValueChange={handleApplicationToggle}
      >
        {applicationData.map((application) => {
          const applicationVal = `application-${application.app_id}`;
          const isOpen = openApplication === applicationVal;

          return (
            <AccordionItem
              key={application.app_id}
              value={applicationVal}
              className="border-none"
            >
              <Menu
                selectedItem={application}
                allowedOperations={allowedApplicationOperations}
                enabledOperations={enabledApplicationOperations}
                level="application"
              >
                <AccordionTrigger
                  onContextMenu={() => {
                    dispatch(setSelectedItem(application));
                    dispatch(setSelectedLevel("application"));
                    dispatch(
                      setStructure({
                        ...structure,
                        model: { ...application },
                      })
                    );
                  }}
                  className={`justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer rounded-sm hover:bg-accent [&>svg:last-child]:hidden m-0 py-1.5 px-2 ${
                    isAnyOperationActive
                      ? "opacity-85 cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  {isOpen ? (
                    <CircleMinus className="w-[20px] text-secondary" />
                  ) : (
                    <CirclePlus className="w-[20px] text-gray-800" />
                  )}
                  <p
                    className={`text-md ${
                      isOpen ? "font-bold" : "font-normal"
                    }`}
                  >
                    {application.application_type}
                  </p>
                </AccordionTrigger>
              </Menu>

              <AccordionContent className="p-0 m-0 ml-3">
                <Operator />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <Cut defaultEnabledOps={defaultEnabledOps} level="application" />
    </div>
  );
};

export default Application;
