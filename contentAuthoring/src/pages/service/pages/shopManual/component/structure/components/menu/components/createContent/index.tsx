import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import SelectedAggregate from "./components/selectedAggregate";
import MasterDataUpload from "./components/masterDataUpload";
import { useDispatch, useSelector } from "react-redux";
import { setOperationByLevel } from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";

const CreateContent = ({ isCreateContent }: any) => {
  const { selectedLevel } = useSelector((state: RootState) => state.service);

  const dispatch = useDispatch();
  const handleClose = () => {
    dispatch(
      setOperationByLevel({
        level: selectedLevel as any,
        operation: "isCreateContent",
        value: false,
      })
    );
  };
  return (
    <Dialog open={isCreateContent} onOpenChange={handleClose}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <Button variant="default">Open Create Content</Button>
      </DialogTrigger>

      {/* Dialog Content */}
      <DialogContent className="w-[80vw] h-[90vh]">
        {/* Your Components */}
        <div className="flex gap-2">
          <SelectedAggregate />
          <MasterDataUpload />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateContent;
