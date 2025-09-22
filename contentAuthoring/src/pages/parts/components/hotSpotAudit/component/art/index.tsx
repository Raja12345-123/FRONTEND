//Components
import Canvas from "./component/canvas";
import AssemblyName from "./component/assemblyName";

const Art = () => {
  return (
    <div className=" relative w-[40%] border-1">
      <div className="flex items-center h-12 border-b-1 w-full p-3 bg-white">
        <h2 className="font-bold">ART</h2>
      </div>
      <Canvas />
      <AssemblyName />
    </div>
  );
};

export default Art;
