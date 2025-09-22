import { Series } from "./types";

export async function fetchSeries(): Promise<Series[]> {
  // Mock data for now - replace with actual API call when ready
  return [
    {
      id: "domestic",
      name: "Domestic",
      children: [
        { id: "bs1", name: "BS1" },
        { id: "bs3", name: "BS3" },
        { id: "bs4", name: "BS4" },
        {
          id: "bs6",
          name: "BS6",
          children: [
            { id: "pro-6000", name: "Pro 6000" },
            {
              id: "pro-3000",
              name: "Pro 3000",
              children: [
                { id: "pro-3019", name: "Pro 3019" },
                { id: "pro-605050", name: "Pro 605050" },
                { id: "copy-pro-6048", name: "Copy of Pro 6048" }
              ]
            },
            { id: "pro-7000", name: "Pro 7000" },
            { id: "pro-1000", name: "Pro 1000" }
          ]
        }
      ]
    },
    {
      id: "export",
      name: "Export",
      children: []
    },
    {
      id: "non-auto",
      name: "Non Auto",
      children: []
    }
  ];
}

export async function saveBulletin(data: FormData): Promise<void> {
  // Replace with actual API call when ready
  const response = await fetch("/api/bulletins", {
    method: "POST",
    body: data,
  });
  if (!response.ok) throw new Error("Failed to save bulletin");
}