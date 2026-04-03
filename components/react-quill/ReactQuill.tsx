"use client";

import { useId } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import "react-quill-new/dist/quill.snow.css";

interface IReactQuillEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  customToolbar?: any;
  height?: any;
  isBorder?: boolean;
  isBackground?: boolean;
  id?: string;
}

const ReactQuillNew = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

const ReactQuillEditor = ({
  value = "",
  onChange,
  customToolbar,
  isBorder = true,
  isBackground = true,
  height = "110px",
  id: customId,
}: IReactQuillEditorProps) => {
  const theme = useTheme();
  const generatedId = useId();
  // Replace colons with dashes to make it a valid CSS selector
  const sanitizedId = generatedId.replace(/:/g, "-");
  const editorId = customId || `editor${sanitizedId}`;

  // Default modules with standard toolbar
  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [
        { align: "" },
        { align: "center" },
        { align: "right" },
        { align: "justify" },
      ],
      [{ size: ["small", false, "large", "huge"] }],
      [{ color: [] }, { background: [] }],
    ],
    ...(customToolbar ? { toolbar: customToolbar } : {}),
  };

  // Formats that the editor supports
  const formats = [
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "align",
    "color",
    "background",
  ];

  return (
    <Box
      sx={{
        position: "relative",
        border: isBorder
          ? `1.5px solid ${theme.palette.grayscale[300]}`
          : "none",
        borderRadius: "8px",
        overflow: "hidden",
        "& .ql-toolbar.ql-snow": {
          backgroundColor: isBackground
            ? theme.palette.grayscale[300]
            : "transparent",
          border: "none",
          borderBottom: "1px solid #E5E7EB",
        },
        "& .ql-container.ql-snow": {
          border: "none",
          height,
          
        },
        "& .ql-editor": {
          minHeight: height,
        },
        // Toolbar icon colors - dark icons on light background
        "& .ql-toolbar .ql-stroke": {
          stroke: theme.palette.grayscale[700],
        },
        "& .ql-toolbar .ql-fill": {
          fill: theme.palette.grayscale[700],
        },
        "& .ql-toolbar .ql-picker": {
          color: theme.palette.grayscale[700],
        },
        "& .ql-toolbar .ql-picker-label": {
          color: theme.palette.grayscale[700],
        },
        // Dropdown options styling
        "& .ql-toolbar .ql-picker-options": {
          backgroundColor: "#fff",
          border: "1px solid #E5E7EB",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
        },
        "& .ql-toolbar .ql-picker-options .ql-picker-item": {
          color: theme.palette.grayscale[700],
          padding: "4px 8px",
        },
        "& .ql-toolbar .ql-picker-options .ql-picker-item:hover": {
          backgroundColor: "#f3f4f6",
          color: theme.palette.grayscale[900],
        },
        "& .ql-toolbar button:hover .ql-stroke": {
          stroke: theme.palette.grayscale[900],
        },
        "& .ql-toolbar button:hover .ql-fill": {
          fill: theme.palette.grayscale[900],
        },
        "& .ql-toolbar button.ql-active .ql-stroke": {
          stroke: theme.palette.primary.main,
        },
        "& .ql-toolbar button.ql-active .ql-fill": {
          fill: theme.palette.primary.main,
        },
        "& .ql-toolbar .ql-picker-label:hover": {
          color: theme.palette.grayscale[900],
        },
        "& .ql-toolbar .ql-picker.ql-expanded .ql-picker-label": {
          color: theme.palette.primary.main,
        },
      }}
    >
      <ReactQuillNew
        id={editorId}
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        theme="snow"
        style={{ position: "relative" }}
      />
    </Box>
  );
};

export default ReactQuillEditor;
