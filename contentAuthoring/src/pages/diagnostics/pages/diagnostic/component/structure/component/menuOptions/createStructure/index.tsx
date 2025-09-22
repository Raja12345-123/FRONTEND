//UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

//Redux
import {
  setIsCreateStructure,
  setIsEditStructure,
} from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const CreateStructure = () => {
  const dispatch = useDispatch();
  const { isCreateStructure, isEditStructure } = useSelector(
    (state: RootState) => state.diagnostic
  );

  return (
    <Dialog
      open={isCreateStructure || isEditStructure}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          dispatch(setIsCreateStructure(false));
          dispatch(setIsEditStructure(false));
        }
      }}
    >
      <DialogContent className="!w-[50vw] md:!w-[80vw] sm:!w-[90vw]">
        <DialogHeader>
          <DialogTitle>
            {isCreateStructure
              ? "Create Structure"
              : isEditStructure
              ? "Edit Structure"
              : ""}
          </DialogTitle>
        </DialogHeader>
        <h1>Emission - </h1>
        <h1>Application -</h1>
        <h1>Control Unit -</h1>
        <h1>Data Set -</h1>
        <h1>Create Data Set Button</h1>
        <h1>Dtc -</h1>
        <h1> Edit & Delete Button</h1>
        <h1>Create Dtc Button</h1>
      </DialogContent>
    </Dialog>
  );
};

export default CreateStructure;
