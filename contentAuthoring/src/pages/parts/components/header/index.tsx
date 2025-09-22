import { useState } from "react";

//Icons
import { FilePenLine, FilePlus2 } from "lucide-react";

//UI Components
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

//Components
import AddBom from "./component/bom";
import AddBomAttribute from "./component/bomAttribute";
import AddStructureAttribute from "./component/structureAttribute";

//Types
import { TableHeaderProps } from "./types";

//Redux
import { RootState } from "@/redux/store/store";
import { useSelector } from "react-redux";

const Header = ({
  title,
  isAction = false,
  setIsEditing = () => {},
  isOpen = false,
  onClose = () => {},
  onBomAttributeAdded = () => {},
  onStructureAttributeAdded = () => {},
  onBomAdded = () => {},
  onAddClick,
  onEditClick,
}: TableHeaderProps) => {
  //State to manage edit mode
  const [isEditMode, setIsEditMode] = useState(false);

  const {
    isUbomAssemblySelected,
    ubomBomData,
    ubomStructureAttributesData,
    ubomBomAttributesData,
    selectedUbomBom,
    selectedUbomBomAttribute,
    selectedUbomStructureAttribute,
    structure,
  } = useSelector((state: RootState) => state.parts);
  const selectedStructureId = structure?.assembly?.structure_id || 0;
  const selectedPartId = selectedUbomBom?.part_dtl_id || 0;

  //Function to determine click behavior for Add button
  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditMode(false);
    if (
      (title === "BOM Attributes" ||
        title === "BOM" ||
        title === "Structure Attributes") &&
      onAddClick
    ) {
      onAddClick();
    } else {
      setIsEditing(true);
    }
  };

  //Function to determine click behavior for Edit button
  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditMode(true);
    if (
      (title === "BOM Attributes" ||
        title === "BOM" ||
        title === "Structure Attributes") &&
      onEditClick
    ) {
      onEditClick();
    } else {
      setIsEditing(true);
    }
  };

  //Function to determine click behavior for Close Modal
  const handleModalClose = () => {
    setIsEditMode(false);
    onClose();
  };

  //Function to determine if Edit icon should be shown
  const shouldShowEditIcon = () => {
    if (!isUbomAssemblySelected) return false;

    switch (title) {
      case "BOM":
        return ubomBomData && ubomBomData.length > 0 && selectedUbomBom;
      case "Structure Attributes":
        return (
          selectedStructureId !== 0 &&
          ubomStructureAttributesData &&
          ubomStructureAttributesData.length > 0 &&
          selectedUbomStructureAttribute
        );
      case "BOM Attributes":
        return (
          selectedPartId !== 0 &&
          ubomBomData &&
          ubomBomData.length > 0 &&
          ubomBomAttributesData &&
          ubomBomAttributesData.length > 0 &&
          selectedUbomBomAttribute
        );
      default:
        return selectedPartId !== 0;
    }
  };

  //Function to determine if Add icon should be shown
  const shouldShowAddIcon = () => {
    if (!isAction || !isUbomAssemblySelected) return false;

    switch (title) {
      case "BOM":
        return selectedStructureId !== 0; // Can add BOM if assembly is selected
      case "BOM Attributes":
        return selectedPartId !== 0 && selectedUbomBom; // Can add attributes if BOM part is selected
      case "Structure Attributes":
        return selectedStructureId !== 0; // Can add structure attributes if assembly is selected
      default:
        return true;
    }
  };

  return (
    <>
      <div className="p-5 w-full flex justify-between items-center group">
        <h1 className="text-lg font-bold text-secondary">{title}</h1>
        <div className="flex gap-2">
          {shouldShowAddIcon() && (
            <>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="cursor-pointer bg-transparent border-none p-1 hover:bg-gray-100 rounded"
                      onClick={handleAddClick}
                    >
                      <FilePlus2 className="w-5 h-5 text-primary" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" align="end">
                    <p>Add</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {shouldShowEditIcon() && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="cursor-pointer bg-transparent border-none p-1 hover:bg-gray-100 rounded"
                        onClick={handleEditClick}
                      >
                        <FilePenLine className="w-5 h-5 text-primary" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" align="end">
                      <p>Edit</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </>
          )}
        </div>
      </div>

      {/* BOM Attribute Modal */}
      {title === "BOM Attributes" && (
        <AddBomAttribute
          isOpen={isOpen}
          onClose={handleModalClose}
          onAttributeAdded={onBomAttributeAdded}
          isEditMode={isEditMode}
        />
      )}

      {/* Structure Attribute Modal */}
      {title === "Structure Attributes" && (
        <AddStructureAttribute
          isOpen={isOpen}
          onClose={handleModalClose}
          onAttributeAdded={onStructureAttributeAdded}
          isEditMode={isEditMode}
        />
      )}

      {/* BOM Modal */}
      {title === "BOM" && (
        <AddBom
          isOpen={isOpen}
          onClose={handleModalClose}
          onBomAdded={onBomAdded}
          isEditMode={isEditMode}
        />
      )}
    </>
  );
};

export default Header;
