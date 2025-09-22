import { useEffect, useState } from "react";

//UI Components
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Alert
import toast from "react-hot-toast";

//Types
import { AddAttributeProps, AttributeItem } from "../../types";

//Redux
import {
  useLazyGetAllAttributesListQuery,
  useLazyGetBomAttributesQuery,
  usePostAddAndEditBomAttributesMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import { setUbomBomAttributesData } from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const AddBomAttribute = ({
  isOpen,
  onClose,
  onAttributeAdded,
  isEditMode = false,
}: AddAttributeProps) => {
  const dispatch = useDispatch();
  const { selectedUbomBom } = useSelector((state: RootState) => state.parts);
  const selectedPartId = selectedUbomBom?.part_dtl_id;

  // States
  const [formData, setFormData] = useState({
    attribute_id: "",
    description: "",
  });
  const [attributesList, setAttributesList] = useState<AttributeItem[]>([]);
  const [isAttributesLoaded, setIsAttributesLoaded] = useState(false);
  const [selectedAttributeRow, setSelectedAttributeRow] =
    useState<AttributeItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //API calls
  const [postAddAndEditBomAttributes, { isLoading: isApiLoading }] =
    usePostAddAndEditBomAttributesMutation();
  const [getAllAttributesList, { isLoading: isAttributesLoading }] =
    useLazyGetAllAttributesListQuery();
  const [getBomAttributes, { isLoading: isRefetchLoading }] =
    useLazyGetBomAttributesQuery();

  //Function to get selected attribute from localStorage for UBOM
  const getSelectedAttributeFromLS = () => {
    const structureTab = localStorage.getItem("structureTab");
    const ubom = structureTab === "ubom";
    const key = ubom
      ? "selectedUbomBomAttributeData"
      : "selectedBomAttributeData";

    const savedData = localStorage.getItem(key);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        return parsed;
      } catch (error) {
        return null;
      }
    }
    return null;
  };

  // Load attributes when modal opens
  useEffect(() => {
    if (isOpen && !isAttributesLoaded) {
      loadAttributes();
    }
  }, [isOpen]);

  // Handle form population after attributes are loaded
  useEffect(() => {
    if (isOpen && isEditMode && isAttributesLoaded) {
      const selectedAttributeData = getSelectedAttributeFromLS();
      if (selectedAttributeData) {
        let attributeId = "";
        if (selectedAttributeData.attribute_name) {
          const matchingAttribute = attributesList.find(
            (attr) =>
              attr.attribute_name === selectedAttributeData.attribute_name
          );
          if (matchingAttribute) {
            attributeId = matchingAttribute.attribute_id.toString();
          } else {
            console.warn(
              "No matching attribute found for name:",
              selectedAttributeData.attribute_name
            );
          }
        }
        if (attributeId) {
          setFormData({
            attribute_id: attributeId,
            description: selectedAttributeData.description || "",
          });
          setSelectedAttributeRow({
            ...selectedAttributeData,
            attribute_id: parseInt(attributeId),
          });
        } else {
          console.warn(
            "Could not determine attribute_id from localStorage data"
          );
        }
      } else {
        console.log("No selected attribute data found in localStorage");
      }
    } else if (isOpen && !isEditMode) {
      // Reset form for add mode
      setFormData({
        attribute_id: "",
        description: "",
      });
      setSelectedAttributeRow(null);
    }
  }, [isOpen, isEditMode, isAttributesLoaded, attributesList]);

  //Function to load attributes list
  const loadAttributes = async () => {
    try {
      const response = await getAllAttributesList().unwrap();
      setAttributesList(response || []);
      setIsAttributesLoaded(true);
    } catch (error: any) {
      toast.error("Failed to load attributes list");
      setAttributesList([]);
    }
  };

  //Function to refetch BOM attributes after successful add/edit - using UBOM state
  const refetchBomAttributes = async () => {
    try {
      if (!selectedPartId) {
        return;
      }

      const response = await getBomAttributes(selectedPartId).unwrap();
      dispatch(setUbomBomAttributesData(response));

      // update localStorage for UBOM
      const structureTab = localStorage.getItem("structureTab");
      const ubom = structureTab === "ubom";
      const key = ubom ? "ubomBomAttributesData" : "bomAttributesData";
      localStorage.setItem(key, JSON.stringify(response));
    } catch (error: any) {
      console.error("❌ Error refetching UBOM BOM attributes:", error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      attribute_id: value,
    }));
  };

  // Handle select open - load attributes if not loaded
  const handleSelectOpen = () => {
    if (!isAttributesLoaded && !isAttributesLoading) {
      loadAttributes();
    }
  };

  const handleSubmit = async () => {
    try {
      // Validate required fields
      if (!formData.attribute_id) {
        toast.error("Attribute is required");
        return;
      }

      if (!formData.description.trim()) {
        toast.error("Description is required");
        return;
      }

      if (!selectedPartId) {
        toast.error("No part selected");
        return;
      }

      // Additional validation for edit mode
      if (isEditMode && !selectedAttributeRow) {
        toast.error("No attribute selected for editing");
        return;
      }

      setIsSubmitting(true);

      // Prepare API payload for UBOM
      const payload = {
        prt_dtl_id: selectedPartId,
        attribute_id: parseInt(formData.attribute_id),
        description: formData.description.trim(),
        part_ref_id:
          isEditMode && selectedAttributeRow?.ref_id
            ? selectedAttributeRow.ref_id
            : null,
      };

      // Make API call to add/edit attribute
      await postAddAndEditBomAttributes(payload).unwrap();

      toast.success(
        isEditMode
          ? "UBOM BOM attribute updated successfully!"
          : "UBOM BOM attribute added successfully!"
      );

      // Refetch BOM attributes to update the list
      await refetchBomAttributes();

      // Reset form
      setFormData({
        attribute_id: "",
        description: "",
      });

      // Reset selected attribute row
      setSelectedAttributeRow(null);

      // Dispatch events for other components
      window.dispatchEvent(
        new CustomEvent("attributeAdded", {
          detail: {
            sourceLevel: "attribute",
            targetLevel: "attribute",
            partId: selectedPartId,
            operation: isEditMode ? "update" : "add",
            context: "ubom",
          },
        })
      );

      window.dispatchEvent(
        new CustomEvent("attributeOperationComplete", {
          detail: {
            sourceLevel: "attribute",
            targetLevel: "attribute",
            operation: isEditMode ? "update" : "add",
          },
        })
      );

      // Call parent callback
      onAttributeAdded();
    } catch (error: any) {
      // Handle different types of errors
      let errorMessage = `Failed to ${
        isEditMode ? "update" : "add"
      } UBOM BOM attribute`;

      if (error?.status === 400) {
        errorMessage = "Invalid data provided";
      } else if (error?.status === 409) {
        errorMessage = "Attribute already exists for this part";
      } else if (error?.status === 500) {
        errorMessage = "Server error occurred";
      } else if (error?.data?.message) {
        errorMessage = error.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting && !isApiLoading && !isRefetchLoading) {
      // Reset form on close
      setFormData({
        attribute_id: "",
        description: "",
      });

      // Reset selected attribute row
      setSelectedAttributeRow(null);

      // Reset attributes loaded state for next time
      setIsAttributesLoaded(false);
      setAttributesList([]);

      onClose();
    }
  };

  // Determine if form is in loading state
  const isLoading = isSubmitting || isApiLoading || isRefetchLoading;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          handleClose();
        }
      }}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? "Edit UBOM BOM Attribute" : "Add UBOM BOM Attribute"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-5">
          {/* Attribute Select Field */}
          <div className="space-y-2">
            <Label htmlFor="attribute_id" className="text-right">
              Attribute *
            </Label>
            <div className="">
              <Select
                value={formData.attribute_id}
                onValueChange={handleSelectChange}
                disabled={isLoading}
                onOpenChange={(open) => open && handleSelectOpen()}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select attribute" />
                </SelectTrigger>
                <SelectContent>
                  {isAttributesLoading ? (
                    <SelectItem value="loading" disabled>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                        Loading attributes...
                      </div>
                    </SelectItem>
                  ) : attributesList.length === 0 ? (
                    <SelectItem value="no-data" disabled>
                      No attributes available
                    </SelectItem>
                  ) : (
                    attributesList.map((attribute) => (
                      <SelectItem
                        key={attribute.attribute_id}
                        value={attribute.attribute_id.toString()}
                      >
                        {attribute.attribute_name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Description Input Field */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-right">
              Description *
            </Label>
            <div className="col-span-3 relative">
              <Input
                id="description"
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                placeholder="Enter description"
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isLoading) {
                    handleSubmit();
                  }
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            onClick={handleSubmit}
            disabled={
              isLoading ||
              !formData.attribute_id ||
              !formData.description.trim()
            }
          >
            {isLoading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            )}
            {isLoading
              ? isRefetchLoading
                ? "Updating..."
                : isEditMode
                ? "Updating..."
                : "Adding..."
              : isEditMode
              ? "Update Attribute"
              : "Add Attribute"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddBomAttribute;
