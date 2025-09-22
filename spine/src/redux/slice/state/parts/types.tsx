export interface PartsState {
  advanceSearchCount: number;
  selectedView: string;
  hideList: boolean;
  canvasReset: number;
  searchAccordionValue: string | undefined;
  graphicalSearchComponent: boolean;
  collisionSearchComponent: boolean;
  highlightParts: number[];
  downloadAndPrintData: any[];
  isDownloadAndPrintLoading: boolean;
  // Search functionality
  originalData: any[]; // Store original unfiltered data
  filteredData: any[]; // Store filtered data based on search
  searchQuery: string; // Current search query
  isSearchActive: boolean; // Whether search is currently active
  searchFilters: {
    global: string; // Global search across all fields
    fieldSpecific: { [key: string]: string }; // Field-specific search filters
  };
}
