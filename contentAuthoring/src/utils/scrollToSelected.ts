// utils/scrollToSelected.ts

export const scrollToDeepestSelection = () => {
  const storageKeys = [
    { key: "selectedAssemblyName", type: "assembly" }, // Level 0 (deepest)
    { key: "openAggregate", type: "accordion" }, // Level 1
    { key: "openFert", type: "accordion" }, // Level 2
    { key: "openModel", type: "accordion" }, // Level 3
    { key: "openApplication", type: "accordion" }, // Level 4
    { key: "openEmission", type: "accordion" }, // Level 5
    { key: "openDivision", type: "accordion" }, // Level 6 (shallowest)
  ];

  let deepestElement: any = null;
  let deepestLevel = 999; // Start with high number, find the LOWEST level

  storageKeys.forEach((item, index) => {
    const value = localStorage.getItem(item.key);

    if (value) {
      let element: HTMLElement | null = null;

      if (item.type === "assembly") {
        element = document.querySelector(
          `[data-assembly-name="${value}"]`
        ) as HTMLElement | null;
      } else {
        element = document.querySelector(
          `[value="${value}"]`
        ) as HTMLElement | null;
      }

      // FIXED: Find the LOWEST index (deepest level) - changed from > to <
      if (element && index < deepestLevel) {
        deepestElement = element;
        deepestLevel = index;
      }
    }
  });

  if (deepestElement) {
    requestAnimationFrame(() => {
      deepestElement.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
    });
    return true;
  }
  return false;
};

export const scrollToDeepestSelectionWithDelay = (
  maxRetries = 5,
  delay = 200
) => {
  let retries = 0;

  const attemptScroll = () => {
    const hasScrolled = scrollToDeepestSelection();

    if (!hasScrolled && retries < maxRetries) {
      retries++;
      setTimeout(attemptScroll, delay);
    } else if (hasScrolled) {
      console.log("Scroll successful!");
    } else {
      console.log("All scroll attempts failed");
    }
  };

  setTimeout(attemptScroll, delay);
};

export const scrollToDeepestSelectionWhenReady = () => {
  const maxWaitTime = 10000; // 10 seconds max wait
  const startTime = Date.now();

  const checkAndScroll = () => {
    // Check if we have the deepest element available
    const selectedAssemblyName = localStorage.getItem("selectedAssemblyName");
    if (selectedAssemblyName) {
      const assemblyElement = document.querySelector(
        `[data-assembly-name="${selectedAssemblyName}"]`
      );
      if (assemblyElement) {
        assemblyElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
          inline: "nearest",
        });
        return true;
      }
    }

    // If assembly not found, try other levels
    const hasScrolled = scrollToDeepestSelection();
    if (hasScrolled) {
      return true;
    }

    // If still not found and we haven't exceeded max wait time, try again
    if (Date.now() - startTime < maxWaitTime) {
      setTimeout(checkAndScroll, 500);
    } else {
      console.log("Timeout waiting for elements to load");
    }

    return false;
  };

  // Start checking after a short delay
  setTimeout(checkAndScroll, 1000);
};

export const scrollToSelectedItem = (level: string) => {
  const storageMap = {
    division: "openDivision",
    emission: "openEmission",
    application: "openApplication",
    model: "openModel",
    fert: "openFert",
    aggregate: "openAggregate",
    assembly: "selectedAssemblyName",
  };

  const storageKey = storageMap[level as keyof typeof storageMap];
  if (!storageKey) return;

  const value = localStorage.getItem(storageKey);
  if (!value) return;

  let selector = "";
  if (level === "assembly") {
    selector = `[data-assembly-name="${value}"]`;
  } else {
    selector = `[value="${value}"]`;
  }

  const element = document.querySelector(selector) as HTMLElement | null;
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
  }
};
