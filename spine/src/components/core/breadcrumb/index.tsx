//Icons
import { ArrowLeft } from "lucide-react";

//UI Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

//Routing
import { Link, useLocation, useNavigate } from "react-router";

const BreadcrumbComponent = () => {
  const location = useLocation();
  const navigate = useNavigate();

  console.log(location);
  const pathnames: string[] = location.pathname.split("/").filter((x) => x);

  // Function to handle special capitalization cases
  const formatBreadcrumbText = (text: string): string => {
    const decodedText = decodeURIComponent(text);

    // Handle specific cases
    if (decodedText.toLowerCase() === "bom") {
      return "BOM";
    }

    // Add other special cases as needed
    // if (decodedText.toLowerCase() === 'api') return 'API';
    // if (decodedText.toLowerCase() === 'ui') return 'UI';

    // Default capitalization for other cases
    return (
      decodedText.charAt(0).toUpperCase() + decodedText.slice(1).toLowerCase()
    );
  };

  return (
    <div className="flex items-center gap-3 sm:gap-2">
      {pathnames.length > 0 && (
        <button
          onClick={() => navigate(-1)}
          className="p-2 md:p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 transition"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5 md:w-4 md:h-4 text-gray-600 cursor-pointer" />
        </button>
      )}

      <Breadcrumb className="text-sm text-gray-600">
        <BreadcrumbList className="flex items-center !gap-2 sm:!gap-0.5">
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                to="/home"
                className="hover:text-primary transition-colors p-0 sm:text-xs"
              >
                Home
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {pathnames.length > 0 && <BreadcrumbSeparator />}

          {pathnames.map((value: string, index: number) => {
            const to: string = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast: boolean = index === pathnames.length - 1;
            const displayText = formatBreadcrumbText(value);

            return (
              <div
                key={to}
                className="flex items-center gap-2 sm:gap-0.5 sm:text-xs"
              >
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    {!isLast ? (
                      <Link
                        to={to}
                        className="hover:text-primary transition-colors gap-2 p-0"
                      >
                        {displayText}
                      </Link>
                    ) : (
                      <span className="text-gray-500">{displayText}</span>
                    )}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </div>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default BreadcrumbComponent;
