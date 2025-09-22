// utils/scrollToSelectedUbom.ts

export const scrollToDeepestUbomSelection = () => {
  const storageKeys = [
    { key: "selectedUbomAssemblyId", type: "ubom-assembly" }, // Level 0 (deepest)
    { key: "openUbomAggregate", type: "accordion" }, // Level 1
    { key: "openUbomSection", type: "accordion" }, // Level 2 (shallowest)
  ];

  let deepestElement: any = null;
  let deepestLevel = 999; // Start with high number, find the LOWEST level

  storageKeys.forEach((item, index) => {
    const value = localStorage.getItem(item.key);

    if (value) {
      let element: HTMLElement | null = null;

      if (item.type === "ubom-assembly") {
        // For UBOM Assembly, you might use a data attribute similar to the parts example
        element = document.querySelector(
          `[data-ubom-assembly-id="${value}"]`
        ) as HTMLElement | null;
      } else {
        // For accordion levels
        element = document.querySelector(
          `[value="${value}"]`
        ) as HTMLElement | null;
      }

      // Find the LOWEST index (deepest level)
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

export const scrollToDeepestUbomSelectionWithDelay = (
  maxRetries = 5,
  delay = 200
) => {
  let retries = 0;

  const attemptScroll = () => {
    const hasScrolled = scrollToDeepestUbomSelection();

    if (!hasScrolled && retries < maxRetries) {
      retries++;
      setTimeout(attemptScroll, delay);
    } else if (hasScrolled) {
      console.log("UBOM Scroll successful!");
    } else {
      console.log("All UBOM scroll attempts failed");
    }
  };

  setTimeout(attemptScroll, delay);
};

export const scrollToDeepestUbomSelectionWhenReady = () => {
  const maxWaitTime = 10000; // 10 seconds max wait
  const startTime = Date.now();

  const checkAndScroll = () => {
    // Check if we have the deepest element available (UBOM Assembly)
    const selectedUbomAssemblyId = localStorage.getItem(
      "selectedUbomAssemblyId"
    );
    if (selectedUbomAssemblyId) {
      const assemblyElement = document.querySelector(
        `[data-ubom-assembly-id="${selectedUbomAssemblyId}"]`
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
    const hasScrolled = scrollToDeepestUbomSelection();
    if (hasScrolled) {
      return true;
    }

    // If still not found and we haven't exceeded max wait time, try again
    if (Date.now() - startTime < maxWaitTime) {
      setTimeout(checkAndScroll, 500);
    } else {
      console.log("Timeout waiting for UBOM elements to load");
    }

    return false;
  };

  // Start checking after a short delay
  setTimeout(checkAndScroll, 1000);
};

export const scrollToSelectedUbomItem = (level: string) => {
  const storageMap = {
    ubomSection: "openUbomSection",
    ubomAggregate: "openUbomAggregate",
    ubomAssembly: "selectedUbomAssemblyId",
  };

  const storageKey = storageMap[level as keyof typeof storageMap];
  if (!storageKey) return;

  const value = localStorage.getItem(storageKey);
  if (!value) return;

  let selector = "";
  if (level === "ubomAssembly") {
    selector = `[data-ubom-assembly-id="${value}"]`;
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
