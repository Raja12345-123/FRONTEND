//Global Components
import ThreeDModel from "@/components/core/threeDModel";
import Selection from "../selection";

//Assets
const glbUrl = "/assets/model.glb";

const handleClick = () => {
  console.log("Collision");
};

const ThreeDParts = () => {
  return (
    // Container for the 3D model view with selection overlay
    <div className="w-full flex justify-center items-center shadow-md border-1 rounded-xl h-[55vh] bg-accent relative">
      <ThreeDModel
        handleClick={handleClick} // Passes event handler to enable 3D model interactions
        glbUrl={glbUrl}
      />
      <Selection />
    </div>
  );
};

export default ThreeDParts;
