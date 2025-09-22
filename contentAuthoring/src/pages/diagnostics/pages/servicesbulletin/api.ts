import { Series } from "./types";

export const fetchSeries = async (): Promise<Series[]> => {
  return [
    { id: "domestic", name: "DOMESTIC" },
    { id: "export", name: "EXPORT" },
    { id: "nonauto", name: "NON AUTO" },
  ];
};

export async function saveBulletin(data: FormData): Promise<void> {
  const response = await fetch("/api/bulletins", {
    method: "POST",
    body: data,
  });
  if (!response.ok) throw new Error("Failed to save bulletin");
}
