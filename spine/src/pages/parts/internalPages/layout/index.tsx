import { useLocation } from "react-router";

//Components
import ArtAndBomOptions from "../components/options/artAndBomOptions";
import RestPagesOptions from "../components/options/restPagesOptions";
import EditFilter from "../components/editFilter";

//Global Components
import PartsBreadcrumb from "../components/breadcrumb";

//Types
interface Props {
  children: React.ReactNode;
}

const PartsInternalPagesLayout = ({ children }: Props) => {
  const { pathname } = useLocation(); // Get current route
  const path = pathname.split("/").pop(); // Extract last path segment

  return (
    <div className="px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4 py-7 lg:py-6 md:py-5 sm:py-4 flex flex-col justify-center gap-7 md:gap-4">
      <div className="flex justify-between w-full h-full xl:flex-col xl:gap-4">
        <PartsBreadcrumb />

        {path &&
        ["assembly", "aggregate", "advance-search-result"].includes(path) ? (
          <EditFilter />
        ) : (
          <ArtAndBomOptions />
        )}
      </div>

      {/* Conditional options rendering */}
      {path &&
      ["assembly", "aggregate", "advance-search-result"].includes(path) ? (
        <RestPagesOptions />
      ) : (
        <></>
      )}

      {/* Render children content */}
      {children}
    </div>
  );
};

export default PartsInternalPagesLayout;
