import { useState, useCallback, useMemo } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import Model from "../model";
import Menu from "../../../menu";

import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";

import { OperationFlags } from "@/redux/slice/state/parts/types";
import { usePostModelMutation } from "@/redux/slice/api/global/globalApiSlice";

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

interface ApplicationProps {
  applicationData: any[];
  div_id: number;
  emission_id: number;
  isLoading: boolean;
}

const Application = ({
  applicationData,
  div_id,
  emission_id,
  isLoading,
}: ApplicationProps) => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel, enabledOperationsByLevel } =
    useSelector((state: RootState) => state.training);

  const enabledApplicationOperations =
    enabledOperationsByLevel.application?.length > 0
      ? enabledOperationsByLevel.application
      : defaultEnabledOps;

  const [openApplication, setOpenApplication] = useState<string>("");

  const [getModel, { data: models = [], isLoading: isModelsLoading }] =
    usePostModelMutation();

  const isAnyOperationActive = useMemo(
    () =>
      Object.values(operationsByLevel).some((levelOps) =>
        Object.entries(levelOps as OperationFlags).some(
          ([opKey, opValue]) =>
            opValue === true && opKey !== "isCopy" && opKey !== "isCut"
        )
      ),
    [operationsByLevel]
  );

  const resetStructureBelowApplication = useCallback(() => {
    dispatch(
      setStructure({
        ...structure,
        application: {},
        model: {},
        topic: {},
      })
    );
    dispatch(setSelectedItem(null));
    dispatch(setSelectedLevel("application"));
  }, [dispatch, structure]);

  const handleApplicationToggle = useCallback(
    async (val: string | undefined) => {
      if (isAnyOperationActive) return;

      setOpenApplication(val || "");

      if (!val) {
        resetStructureBelowApplication();
        return;
      }

      const id = Number(val.replace("application-", ""));
      if (!id) return;

      await getModel({ div_id, emission_id, app_id: id });

      const selectedApplication = applicationData.find((a) => a.app_id === id);
      if (selectedApplication) {
        dispatch(setSelectedLevel("application"));
        dispatch(setSelectedItem(selectedApplication));
        dispatch(
          setStructure({
            ...structure,
            application: selectedApplication,
          })
        );
      }
    },
    [
      isAnyOperationActive,
      getModel,
      applicationData,
      dispatch,
      div_id,
      emission_id,
      structure,
      resetStructureBelowApplication,
    ]
  );

  const handleContextMenu = useCallback(
    (application: any) => {
      dispatch(setSelectedItem(application));
      dispatch(setSelectedLevel("application"));
      dispatch(
        setStructure({
          ...structure,
          model: { ...application },
        })
      );
    },
    [dispatch, structure]
  );

  if (isLoading) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">Loading...</p>
      </div>
    );
  }

  if (!applicationData.length) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">No Application Found!</p>
      </div>
    );
  }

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
                  onContextMenu={() => handleContextMenu(application)}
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
                <Model
                  modelsData={models}
                  div_id={div_id}
                  emission_id={emission_id}
                  app_id={application.app_id}
                  isLoading={isModelsLoading}
                />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default Application;
