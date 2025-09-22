import { TabName, FormDefaults } from "./types";

// Returns empty form defaults
const emptyDefaults = (): FormDefaults => ({
  select_market: "",
  select_emission: "",
  select_model: "",
});

export const getTabScopedDefaults = (tab: TabName): FormDefaults => {
  try {
    const selectedTab = localStorage.getItem("selectedTab");
    const raw = localStorage.getItem("searchSelection");

    // No data or tab mismatch
    if (!raw || selectedTab !== tab) return emptyDefaults();
    const parsed = JSON.parse(raw);

    // Tab mismatch in parsed data
    if (parsed?.tab !== tab) return emptyDefaults();

    // Return stored selections
    return {
      select_market: String(parsed.market?.id ?? ""),
      select_emission: String(parsed.emission?.id ?? ""),
      select_model: String(parsed.model?.id ?? ""),
    };
  } catch (err) {
    // Fallback on parse error
    console.error("Failed to load tab-scoped defaults:", err);
    return emptyDefaults();
  }
};
