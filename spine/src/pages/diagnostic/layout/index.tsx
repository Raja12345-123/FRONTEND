//Global Components
import BreadcrumbComponent from "@/components/core/breadcrumb";

//Types
interface Props {
  children: React.ReactNode;
}

const DiagnosticPagesLayout = ({ children }: Props) => {
  return (
    <div className="px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4 py-7 lg:py-6 md:py-5 sm:py-4 flex flex-col justify-center gap-7 sm:gap-5">
      <div className="flex justify-between w-full h-full">
        <BreadcrumbComponent /> {/* Breadcrumb navigation */}
      </div>
      {children} {/* Page content */}
    </div>
  );
};

export default DiagnosticPagesLayout;
