import { RootState } from "@/redux/store/store";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

const FileViewer = () => {
  const { manualUrl } = useSelector((state: RootState) => state.service);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (manualUrl?.signed_pdf_url && window.innerWidth < 768) {
      // Scroll only for small screens
      iframeRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [manualUrl?.signed_pdf_url]);

  const getExtension = (url: string) => {
    return url?.split("?")[0]?.split(".").pop()?.toLowerCase() || "";
  };

  if (!manualUrl) {
    return (
      <p className="w-full border rounded-md text-xl font-semibold flex justify-center items-center h-[70vh]">
        No manual selected
      </p>
    );
  }

  const extension = getExtension(manualUrl.signed_pdf_url);

  // ✅ Special case: Eats Information → force load HTML file
  if (manualUrl.agg_name === "Eats Information") {
    return (
      <div className="flex flex-col w-full h-full">
        <div className="py-1 text-md font-semibold">
          HTML - {manualUrl.name ?? "Manual"}
        </div>

        <iframe
          ref={iframeRef}
          src="/6048_SM_EATS/Service_Manual_Eats/Responsive_HTML5/index.html"
          className="w-full h-screen border-none"
          onError={() => setError("Failed to load the document.")}
        />
      </div>
    );
  }

  if (manualUrl.agg_name === "1. DESCRIPTION DESIGN AND FUNCTION") {
    return (
      <div className="flex flex-col w-full h-full">
        <div className="py-1 text-md font-semibold">
          HTML - {manualUrl.name ?? "Manual"}
        </div>

        <iframe
          ref={iframeRef}
          src="/6048_SM_Transmission/Responsive_HTML5/index.html"
          className="w-full h-screen border-none"
          onError={() => setError("Failed to load the document.")}
        />
      </div>
    );
  }

  // Default flow (PDF & other types)
  const iframeSrc =
    extension === "pdf"
      ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
          manualUrl.signed_pdf_url
        )}`
      : "";

  if (!iframeSrc || extension === "fm") {
    return (
      <p className="text-red-500 text-lg font-medium">
        Cannot render `{extension}` file directly. Please convert it to PDF or
        HTML.
      </p>
    );
  }

  return (
    <div className="flex flex-col w-full h-full">
      <div className="py-1 text-md font-semibold">
        {extension.toUpperCase()} - {manualUrl.name ?? "Manual"}
      </div>

      {error ? (
        <p className="w-full border rounded-md text-xl font-semibold flex justify-center items-center h-full">
          {error}
        </p>
      ) : (
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          className="w-full h-screen border-none"
          onError={() => setError("Failed to load the document.")}
        />
      )}
    </div>
  );
};

export default FileViewer;
