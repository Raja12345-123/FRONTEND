//Components
import FertListBom from "./component/fertList";
import UbomBom from "./component/ubom";

//Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const StructureAttribute = () => {
  const { structureTab } = useSelector((state: RootState) => state.parts);

  return <>{structureTab === "fertList" ? <FertListBom /> : <UbomBom />}</>;
};

export default StructureAttribute;
