import React from "react";

export const PdfDownloader: React.FC = () => {
  const handleDownload = async () => {
    try {
      // This URL will be intercepted by Vite proxy
      const response = await fetch("/api/pdf");
      if (!response.ok) throw new Error("Failed to fetch PDF");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      // Create a temporary <a> element to trigger download
      const a = document.createElement("a");
      a.href = url;
      a.download = "downloaded.pdf";
      document.body.appendChild(a);
      a.click();

      // Cleanup
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <button onClick={handleDownload} style={{ padding: "0.5rem 1rem" }}>
      Download PDF
    </button>
  );
};