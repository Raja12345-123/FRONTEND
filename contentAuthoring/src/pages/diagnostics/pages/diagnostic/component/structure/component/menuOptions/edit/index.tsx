import { useEffect, useRef } from "react";

//UI Components
import { Button } from "@/components/ui/button";

//Types
interface EditProps<T> {
  item: T;
  labelKey: keyof T;
  editedName: string;
  setEditedName: (value: string) => void;
  onSave: () => void;
  iconBefore: React.ReactNode;
  isSelected: boolean;
}

const Edit = <T extends Record<string, any>>(props: EditProps<T>) => {
  const {
    item,
    labelKey,
    editedName,
    setEditedName,
    onSave,
    iconBefore,
    isSelected,
  } = props;

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSelected && item[labelKey]) {
      setEditedName(item[labelKey]);
      inputRef.current?.focus();
    }
  }, [isSelected, item, labelKey]);

  return (
    <div className="flex items-center gap-2">
      {iconBefore}
      {isSelected ? (
        <>
          <input
            ref={inputRef}
            className="border px-2 py-1 text-sm rounded bg-white"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSave();
            }}
          />
          <Button
            size="sm"
            variant="link"
            className="text-xs px-2 h-7"
            onClick={onSave}
          >
            Save
          </Button>
        </>
      ) : (
        <span>{item[labelKey]}</span>
      )}
    </div>
  );
};

export default Edit;
