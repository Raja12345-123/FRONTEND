import { Button } from "@/components/ui/button";

//Redux
import { setEditAssembly } from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const Header = () => {
  const dispatch = useDispatch();

  // Get edit state
  const editAssembly = useSelector(
    (state: RootState) => state.service.editAssembly
  );
  return (
    <div className="p-5 w-full flex justify-between items-center">
      <h1 className="text-lg font-bold">Attributes</h1>
      {editAssembly && (
        <div className="flex gap-3">
          <Button variant={"outline"} className="border-primary text-primary">
            Clear {/* Clear button */}
          </Button>
          <Button onClick={() => dispatch(setEditAssembly())}>
            Save {/* Save button */}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Header;
