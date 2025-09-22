//Components
import { useDispatch } from "react-redux";
import Attributes from "./component/attributes";
import Structure from "./component/structure";
import { useEffect } from "react";
import { setPdf } from "@/redux/slice/state/service/serviceSlice";

const WarrantyManual = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(setPdf(""));
  }, []);

  return (
    <main>
      <div className="flex w-full fixed gap-2">
        <div className="w-[30%] border-amber-200">
          <Structure />
        </div>
        <div className="flex-1">
          <Attributes />
        </div>
      </div>
    </main>
  );
};

export default WarrantyManual;
