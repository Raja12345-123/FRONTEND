export interface TableHeaderProps {
  title: string;
  isAction?: boolean;
  isEditing?: boolean;
  setIsEditing?: (val: boolean) => void;
  isOpen?: boolean;
  onClose?: () => void;
  onBomAttributeAdded?: () => void;
  onStructureAttributeAdded?: () => void;
  onBomAdded?: () => void;
  onAddClick?: () => void;
  onEditClick?: () => void;
}

export interface AddBomProps {
  isOpen: boolean;
  onClose: () => void;
  onBomAdded: () => void;
  isEditMode?: boolean;
}

export interface AddAttributeProps {
  isOpen: boolean;
  onClose: () => void;
  onAttributeAdded: () => void;
  isEditMode?: boolean;
}

export interface AttributeItem {
  attribute_id: number;
  attribute_name: string;
  description?: string;
  ref_id?: number;
  [key: string]: any;
}

export interface AddStructureAttributeProps {
  isOpen: boolean;
  onClose: () => void;
  onAttributeAdded: () => void;
  isEditMode?: boolean;
}
