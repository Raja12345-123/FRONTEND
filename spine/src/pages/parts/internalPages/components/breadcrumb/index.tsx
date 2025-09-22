//Icons
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

//UI Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

//Routing
import { Link, useNavigate, useLocation } from "react-router";

// Define the type for stored values
interface StoredValue {
  label: string;
  type: string;
}

const PartsBreadcrumb = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Properly type the state with StoredValue[]
  const [storedValues, setStoredValues] = useState<StoredValue[]>([]);

  // Get stored values from localStorage
  const getStoredValues = (): StoredValue[] => {
    const values: StoredValue[] = [];

    try {
      // Get value (first value)
      const value = JSON.parse(localStorage.getItem("value") || "null");
      if (value && value !== null && value !== "") {
        values.push({ label: value, type: "value" });
      }

      // Get secondValue (aggregate name)
      const secondValue = JSON.parse(
        localStorage.getItem("secondValue") || "null"
      );
      if (secondValue && secondValue !== null && secondValue !== "") {
        values.push({ label: secondValue, type: "secondValue" });
      }

      // Get thirdValue (assembly code)
      const thirdValue = JSON.parse(
        localStorage.getItem("thirdValue") || "null"
      );
      if (thirdValue && thirdValue !== null && thirdValue !== "") {
        values.push({ label: thirdValue, type: "thirdValue" });
      }
    } catch (error) {
      console.error("Error parsing localStorage values:", error);
    }

    return values;
  };

  // Update stored values
  const updateStoredValues = () => {
    console.log("Updating stored values..."); // Debug log
    const values = getStoredValues();
    console.log("New values:", values); // Debug log
    setStoredValues(values);
  };

  // Handle back button click with localStorage check
  const handleBackClick = () => {
    // Update values before navigating back
    updateStoredValues();

    // Small delay to ensure state updates before navigation
    setTimeout(() => {
      navigate(-1);
    }, 10);
  };

  // Run updateStoredValues on route changes
  useEffect(() => {
    updateStoredValues();
  }, [location.pathname]);

  // Also listen for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      // Small delay to allow route change to complete
      setTimeout(() => {
        updateStoredValues();
      }, 50);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 sm:gap-2">
      <button
        onClick={handleBackClick}
        className="p-2 md:p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5 md:w-4 md:h-4 text-gray-600 cursor-pointer" />
      </button>

      <Breadcrumb className="text-sm text-gray-600">
        <BreadcrumbList className="flex items-center !gap-2 sm:!gap-0.5">
          {/* Home - Always show */}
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

          {/* Parts - Always show */}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                to="/parts"
                className="hover:text-primary transition-colors p-0 sm:text-xs"
              >
                Parts
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {/* Stored values from localStorage - Only show if they exist */}
          {storedValues.map((item, index) => {
            return (
              <div
                key={`stored-${item.type}-${index}`}
                className="flex items-center gap-2 sm:gap-0.5 sm:text-xs"
              >
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <span>{item.label}</span>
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

export default PartsBreadcrumb;
