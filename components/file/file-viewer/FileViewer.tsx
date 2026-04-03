import { getIframeViewerUrl } from "@shared/utils";

export const FileViewer = (props: any) => {
  const { fileUrl, fileType } = props;

  const viewerUrl = getIframeViewerUrl(fileUrl, fileType);

  return (
    <iframe
      src={viewerUrl}
      width="100%"
      height="600px"
      style={{ border: "none" }}
    ></iframe>
  );
};

export default FileViewer;
