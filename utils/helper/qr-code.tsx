"use client";
import { errorSnackbar, successSnackbar } from "../snackbar";

export function downloadBase64File(base64Data: string, fileName: string) {
  try {
    const arr = base64Data.split(",");
    if (arr.length !== 2) throw new Error("Invalid base64 format");

    const mime = arr[0].match(/:(.*?);/)?.[1];
    if (!mime) throw new Error("Unable to determine file MIME type");

    const extension = mime.split("/")[1];
    const completeFileName = `${fileName}-${new Date().getTime()}.${extension}`;

    const byteCharacters = atob(arr[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mime });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = completeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    successSnackbar("File Downloaded successfully!");
  } catch {
    errorSnackbar("Failed to download file!");
  }
}

export function copyToClipboard(text: string) {
  if (!navigator?.clipboard) {
    errorSnackbar("Clipboard API not available");
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => successSnackbar("Copied to clipboard!"))
    .catch(() => errorSnackbar("Failed to copy to clipboard!"));
}

export function downloadCanvasFile(fileName: string = "qr-code") {
  const canvas = document.querySelector("canvas");
  if (!canvas) {
    errorSnackbar("No File available to download.");
    return;
  }

  try {
    const link = document.createElement("a");
    link.href = (canvas as HTMLCanvasElement).toDataURL("image/png");
    link.download = `${fileName}-${new Date().getTime()}.png`;
    link.click();
    successSnackbar("File Downloaded successfully!");
  } catch {
    errorSnackbar("Failed to download file!");
  }
}
