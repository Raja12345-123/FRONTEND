export interface HowData {
  item: number;
  title: string;
  desc: string;
}

export interface WhyDataset {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export interface SearchTab {
  id: string;
  label: string;
}

export interface SearchTabContent {
  [key: string]: React.ReactNode;
}
