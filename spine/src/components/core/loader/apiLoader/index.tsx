//Loader
import PuffLoader from "react-spinners/PuffLoader";

//Types
interface ApiLoaderProps {
  size: number;
  color: string;
}

const ApiLoader = ({ size, color }: ApiLoaderProps) => {
  return <PuffLoader size={size} color={color} />; // Renders loading spinner
};

export default ApiLoader;
