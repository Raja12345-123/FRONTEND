//Components
import AssemblyName from "./component/assemblyName";
import Canvas from "./component/canvas";

const Art = ({
  glbUrl,
  svgUrl,
}: {
  glbUrl: string | undefined;
  svgUrl: string | undefined;
}) => {
  return (
    // ART container layout
    <div className=" w-full h-full lg:h-[450px] md:h-[350px] rounded-xl relative ">
      <Canvas glbUrl={glbUrl} svgUrl={svgUrl} />
      <AssemblyName />
    </div>
  );
};

export default Art;
