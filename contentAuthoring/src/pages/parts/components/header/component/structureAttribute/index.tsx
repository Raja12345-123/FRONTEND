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
import { AddStructureAttributeProps, AttributeItem } from "../../types";

//Redux
import {
  useLazyGetAllStructureAttributesListQuery,
  usePostAddAndEditStructureAttributesMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import { RootState } from "@/redux/store/store";
import { useSelector } from "react-redux";

const AddStructureAttribute = ({
  isOpen,
  onClose,
  onAttributeAdded,
  isEditMode = false,
}: AddStructureAttributeProps) => {
  const { structure, selectedUbomStructureAttribute } = useSelector(
    (state: RootState) => state.parts
  );
  const selectedStructureRefId = selectedUbomStructureAttribute?.ref_pk_id;

  // States
  const [formData, setFormData] = useState({
    attribute_id: "",
    value: "",
  });
  const [attributesList, setAttributesList] = useState<AttributeItem[]>([]);
  const [isAttributesLoaded, setIsAttributesLoaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // API Calls
  const [postAddAndEditStructureAttributes, { isLoading: isApiLoading }] =
    usePostAddAndEditStructureAttributesMutation();
  const [getAllStructureAttributesList, { isLoading: isAttributesLoading }] =
    useLazyGetAllStructureAttributesListQuery();

  // Load attributes when modal opens (immediate prefetching)
  useEffect(() => {
    if (isOpen && !isAttributesLoaded) {
      loadAttributes();
    }
  }, [isOpen]);

  // Handle form population after attributes are loaded
  useEffect(() => {
    if (isOpen && isEditMode && isAttributesLoaded) {
      // Check if we have the selected attribute
      if (selectedUbomStructureAttribute) {
        let attributeId = "";
        if (selectedUbomStructureAttribute.attribute_description) {
          const matchingAttribute = attributesList.find(
            (attr) =>
              attr.attribute_description ===
              selectedUbomStructureAttribute.attribute_description
          );

          if (matchingAttribute) {
            attributeId = matchingAttribute.attribute_id.toString();
          } else {
            console.warn(
              "⚠️ No matching attribute found for:",
              selectedUbomStructureAttribute.attribute_description
            );
          }
        }

        setFormData({
          attribute_id: attributeId,
          value: selectedUbomStructureAttribute.value || "",
        });
      } else {
        console.warn("⚠️ No selectedUbomStructureAttribute available");
      }
    } else if (isOpen && !isEditMode) {
      // Reset form for add mode
      setFormData({
        attribute_id: "",
        value: "",
      });
    }
  }, [
    isOpen,
    isEditMode,
    isAttributesLoaded,
    selectedUbomStructureAttribute,
    attributesList,
  ]);

  const loadAttributes = async () => {
    try {
      const response = await getAllStructureAttributesList().unwrap();
      setAttributesList(response || []);
      setIsAttributesLoaded(true);
    } catch (error: any) {
      console.error("❌ Failed to load structure attributes:", error);
      toast.error("Failed to load attributes list");
      setAttributesList([]);
      setIsAttributesLoaded(true); // Set to true even on error to prevent infinite loading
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

      if (!formData.value.trim()) {
        toast.error("Value is required");
        return;
      }

      if (!structure?.assembly?.structure_id) {
        toast.error("No structure selected");
        return;
      }

      setIsSubmitting(true);

      const payload = {
        ref_pk_id: isEditMode ? selectedStructureRefId : null,
        context: "ubom",
        structure_id: structure.assembly.structure_id,
        attribute_id: parseInt(formData.attribute_id),
        value: formData.value.trim(),
      };

      await postAddAndEditStructureAttributes(payload).unwrap();

      toast.success(
        isEditMode
          ? "UBOM Structure attribute updated successfully!"
          : "UBOM Structure attribute added successfully!"
      );

      // Reset form
      setFormData({
        attribute_id: "",
        value: "",
      });

      // Dispatch events for other components
      window.dispatchEvent(
        new CustomEvent("structureAttributeAdded", {
          detail: {
            sourceLevel: "attribute",
            targetLevel: "attribute",
            structureId: structure.assembly.structure_id,
            refId: selectedStructureRefId,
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
            context: "ubom",
          },
        })
      );

      onAttributeAdded();
    } catch (error: any) {
      let errorMessage = `Failed to ${
        isEditMode ? "update" : "add"
      } UBOM structure attribute`;

      if (error?.status === 400) {
        errorMessage = "Invalid data provided";
      } else if (error?.status === 409) {
        errorMessage = "Attribute already exists for this structure";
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
    if (!isSubmitting && !isApiLoading) {
      // Reset form on close
      setFormData({
        attribute_id: "",
        value: "",
      });

      // Reset attributes loaded state for next time
      setIsAttributesLoaded(false);
      setAttributesList([]);

      onClose();
    }
  };

  const isLoading = isSubmitting || isApiLoading;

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
            {isEditMode
              ? "Edit UBOM Structure Attribute"
              : "Add UBOM Structure Attribute"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-5">
          {/* Attribute Select Field */}
          <div className="space-y-2">
            <Label htmlFor="attribute_id">Attribute *</Label>
            <div className="relative">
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
                        {attribute.attribute_description}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Value Input Field */}
          <div className="space-y-2">
            <Label htmlFor="value">File name / Value *</Label>
            <div className="relative">
              <Input
                id="value"
                value={formData.value}
                onChange={(e) => handleInputChange("value", e.target.value)}
                placeholder="Enter value (e.g., xyz.glb)"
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

        <div className="flex justify-end gap-2 mt-6">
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
              isLoading || !formData.attribute_id || !formData.value.trim()
            }
          >
            {isLoading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            )}
            {isEditMode ? "Update Attribute" : "Add Attribute"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddStructureAttribute;
