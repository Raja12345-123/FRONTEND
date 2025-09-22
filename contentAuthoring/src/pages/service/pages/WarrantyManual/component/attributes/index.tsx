//Component
import { Manual } from "@/redux/slice/api/service/types";
import Content from "./components/content";
import Header from "./components/header";

const StructureAttribute = () => {
  const handlePdfSelect = (pdf: Manual) => {
    const pdfUrl = pdf.signed_pdf_url; //actual PDF URL
    const fileName = pdf.pdf_file_name;

    // Use Fetch API to ensure file download works even with auth headers or CORS
    if (!pdfUrl) return;
    fetch(pdfUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName || "manual.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url); // Clean up
      })
      .catch((error) => {
        console.error("Download error:", error);
        // Optionally show toast or alert
      });
  };

  return (
    <>
      {true && (
        <div className="h-full w-full flex flex-col border ">
          <div className="sticky top-0 z-10 h-12 border-b flex items-center ">
            <Header /> {/* Sticky header */}
          </div>
          <div className="h-[85%] overflow-y-auto">
            <Content onPdfSelect={handlePdfSelect} />
          </div>
        </div>
      )}
    </>
  );
};

export default StructureAttribute;
