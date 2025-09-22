//Components
import { useDispatch } from "react-redux";
import StructureAttribute from "./components/atrributes";
import Structure from "./components/structure";
import { useEffect } from "react";
import { setVideos } from "@/redux/slice/state/training/trainingSlice";

const Training = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setVideos([]));
  }, []);
  return (
    <main className="flex w-full h-[70dvh] gap-2">
      <div className="w-1/2">
        <Structure />
      </div>
      <div className="w-1/2">
        <StructureAttribute />
      </div>
    </main>
  );
};

export default Training;
