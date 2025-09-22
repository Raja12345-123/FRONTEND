import { useEffect, useState } from "react";

//Alert
import toast from "react-hot-toast";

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

//Types
import { AddBomProps } from "../../types";

//Redux
import { usePostAddAndEditUbomPartsMutation } from "@/redux/slice/api/parts/partsApiSlice";
import { RootState } from "@/redux/store/store";
import { useSelector } from "react-redux";

const AddBom = ({
  isOpen,
  onClose,
  onBomAdded,
  isEditMode = false,
}: AddBomProps) => {
  const [formData, setFormData] = useState({
    part_no: "",
    part_desc: "",
    qty: "",
    remarks: "",
    callout: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [postAddAndEditUbomParts, { isLoading: isApiLoading }] =
    usePostAddAndEditUbomPartsMutation();

  // Updated to use UBOM-specific state variables
  const { structure, selectedUbomBom, ubomBomData } = useSelector(
    (state: RootState) => state.parts
  );
  const structureTab = localStorage.getItem("structureTab");

  // Load selected part data when in edit mode - Updated to use UBOM state
  useEffect(() => {
    if (
      isEditMode &&
      isOpen &&
      selectedUbomBom &&
      ubomBomData &&
      ubomBomData.length > 0
    ) {
      const selectedPartId = selectedUbomBom.part_dtl_id;
      const field = structureTab === "ubom" ? "part_dtl_id" : "prt_dtl_id";
      const selectedPart = ubomBomData.find(
        (part: any) => Number(part[field]) === selectedPartId
      );

      if (selectedPart) {
        setFormData({
          part_no: selectedPart.part_no || "",
          part_desc: selectedPart.part_desc || "",
          qty: selectedPart.qty?.toString() || "",
          remarks: selectedPart.remarks || "",
          callout: selectedPart.callout?.toString() || "",
        });
      }
    } else if (!isEditMode) {
      // Reset form for add mode
      setFormData({
        part_no: "",
        part_desc: "",
        qty: "",
        remarks: "",
        callout: "",
      });
    }
  }, [isEditMode, isOpen, selectedUbomBom, ubomBomData, structureTab]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      // Validate required fields (only callout and remarks can be edited in edit mode)
      if (!isEditMode) {
        if (!formData.part_no.trim()) {
          toast.error("Part number is required");
          return;
        }

        if (!formData.part_desc.trim()) {
          toast.error("Part description is required");
          return;
        }

        if (!formData.qty.trim()) {
          toast.error("Quantity is required");
          return;
        }
      }

      if (!formData.callout.trim()) {
        toast.error("Callout is required");
        return;
      }

      // Validate callout is a number
      const calloutNumber = parseFloat(formData.callout);
      if (isNaN(calloutNumber) || calloutNumber <= 0) {
        toast.error("Callout must be a valid positive number");
        return;
      }

      // Validate quantity is a number (only for add mode)
      let qtyNumber;
      if (!isEditMode) {
        qtyNumber = parseFloat(formData.qty);
        if (isNaN(qtyNumber) || qtyNumber <= 0) {
          toast.error("Quantity must be a valid positive number");
          return;
        }
      } else {
        qtyNumber = parseFloat(formData.qty); // Use existing quantity in edit mode
      }

      if (!structure?.assembly?.structure_id) {
        toast.error("No assembly selected");
        return;
      }

      setIsSubmitting(true);

      // Prepare API payload - Updated to use UBOM selectedUbomBom
      const payload = {
        prt_dtl_id: isEditMode ? selectedUbomBom?.part_dtl_id : null, // Use selectedUbomBom part ID in edit mode
        structure_id: structure.assembly.structure_id,
        part_no: formData.part_no.trim(),
        part_desc: formData.part_desc.trim(),
        qty: qtyNumber,
        remarks: formData.remarks.trim() || null,
        callout: String(calloutNumber),
      };

      // Make API call
      await postAddAndEditUbomParts(payload).unwrap();

      toast.success(
        isEditMode
          ? "UBOM BOM part updated successfully!"
          : "UBOM BOM part added successfully!"
      );

      // Reset form
      setFormData({
        part_no: "",
        part_desc: "",
        qty: "",
        remarks: "",
        callout: "",
      });

      // Call parent callback
      onBomAdded();
    } catch (error: any) {
      console.error(
        `❌ Error ${isEditMode ? "updating" : "adding"} UBOM BOM part:`,
        error
      );

      let errorMessage = `Failed to ${
        isEditMode ? "update" : "add"
      } UBOM BOM part`;

      if (error?.status === 400) {
        errorMessage = "Invalid data provided";
      } else if (error?.status === 409) {
        errorMessage = "Part already exists in this assembly";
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
        part_no: "",
        part_desc: "",
        qty: "",
        remarks: "",
        callout: "",
      });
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
            {isEditMode ? "Edit UBOM BOM Part" : "Add UBOM BOM Part"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-5">
          {/* Part Number Field */}
          <div className="space-y-2">
            <Label htmlFor="part_no">Part Number</Label>
            <div className="relative">
              <Input
                id="part_no"
                value={formData.part_no}
                onChange={(e) => handleInputChange("part_no", e.target.value)}
                placeholder="Enter part number"
                disabled={isLoading || isEditMode} // Disabled in edit mode
                className={isEditMode ? "bg-gray-100" : ""}
              />
            </div>
          </div>

          {/* Part Description Field */}
          <div className="space-y-2">
            <Label htmlFor="part_desc">Part Description</Label>
            <div className="relative">
              <Input
                id="part_desc"
                value={formData.part_desc}
                onChange={(e) => handleInputChange("part_desc", e.target.value)}
                placeholder="Enter part description"
                disabled={isLoading || isEditMode} // Disabled in edit mode
                className={isEditMode ? "bg-gray-100" : ""}
              />
            </div>
          </div>

          {/* Quantity Field */}
          <div className="space-y-2">
            <Label htmlFor="qty">Quantity</Label>
            <div className="relative">
              <Input
                id="qty"
                type="number"
                min="0"
                step="0.01"
                value={formData.qty}
                onChange={(e) => handleInputChange("qty", e.target.value)}
                placeholder="Enter quantity"
                disabled={isLoading || isEditMode} // Disabled in edit mode
                className={isEditMode ? "bg-gray-100" : ""}
              />
            </div>
          </div>

          {/* Callout Field - Always enabled */}
          <div className="space-y-2">
            <Label htmlFor="callout">Callout</Label>
            <div className="relative">
              <Input
                id="callout"
                type="number"
                min="0"
                step="0.01"
                value={formData.callout}
                onChange={(e) => handleInputChange("callout", e.target.value)}
                placeholder="Enter callout"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Remarks Field - Always enabled */}
          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <div className="relative">
              <Input
                id="remarks"
                value={formData.remarks}
                onChange={(e) => handleInputChange("remarks", e.target.value)}
                placeholder="Enter remarks"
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
              isLoading ||
              !formData.callout.trim() ||
              (!isEditMode &&
                (!formData.part_no.trim() ||
                  !formData.part_desc.trim() ||
                  !formData.qty.trim()))
            }
          >
            {isLoading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            )}
            {isEditMode ? "Update Part" : "Add Part"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddBom;
