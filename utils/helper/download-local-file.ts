export const downloadLocalFile = (fileUrl: string, fileName: string): void => {
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const downloadPdf = async (
  pdfUrl: string,
  fileName: string = "downloaded-file.pdf",
) => {
  try {
    const response = await fetch(pdfUrl, {
      method: "GET",
      headers: {
        Accept: "*/*",
      },
      mode: "cors",
    });

    if (!response.ok) throw new Error("Failed to fetch file");

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    downloadLocalFile(url, fileName);
    window.URL.revokeObjectURL(url);
  } catch {
    downloadLocalFile(pdfUrl, fileName);
  }
};
