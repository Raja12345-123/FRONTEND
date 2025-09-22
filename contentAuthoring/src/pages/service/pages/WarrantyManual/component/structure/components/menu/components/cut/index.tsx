import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { RootState } from "@/redux/store/store";
import { setEnableDisableOptions } from "@/redux/slice/state/parts/partsSlice";

type CutProps = {
  level: keyof RootState["parts"]["operationsByLevel"];
  defaultEnabledOps: (keyof RootState["parts"]["operationsByLevel"]["model"])[];
};

const Cut = ({ level, defaultEnabledOps }: CutProps) => {
  const dispatch = useDispatch();
  const { operationsByLevel } = useSelector((state: RootState) => state.parts);

  const levelOps = operationsByLevel[level];
  const isCut = levelOps?.isCut;

  useEffect(() => {
    if (isCut) {
      dispatch(
        setEnableDisableOptions({
          level,
          baseEnabled: ["isMove"],
        })
      );
    } else {
      dispatch(
        setEnableDisableOptions({
          level,
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [dispatch, isCut, level, defaultEnabledOps]);

  return null;
};

export default Cut;
