export interface Bulletin {
  bulletinDate: string;
  bulletinNumber: string;
  type: string;
  documentHeading: string;
  segment: string;
  fuelType: string;
  emissionNorm: string;
  isActive: boolean;
}

export interface Series {
  id: string;
  name: string;
  children?: Series[];
}
