//Loader
import PuffLoader from "react-spinners/PuffLoader";

const PageLoader = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      {/* Renders loading spinner */}
      <PuffLoader size={70} color="#D9303E" />
    </div>
  );
};

export default PageLoader;
