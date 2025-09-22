export interface BomProps {
  callout: string;
  prt_dtl_id: number;
  part_no: string;
  part_desc: string;
  qty: number;
  remarks: string | null;
  is_nls: boolean;
  is_sp: boolean;
  is_ap: boolean;
  is_sb: boolean;
  orderQuantity?: number;
  part_type?: string;
}

export interface BomComponentProps {
  bomData: BomProps[];
  isLoading?: boolean;
  error?: boolean;
}
