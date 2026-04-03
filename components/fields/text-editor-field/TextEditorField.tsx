"use client";

import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import "react-quill-new/dist/quill.snow.css";
import { TextEditorFieldPropsI } from "./TextEditorField.interface";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});

const TextEditorField = (props: TextEditorFieldPropsI) => {
  const {
    value = "",
    onChange,
    placeholder = "Write something...",
    height = "200px",
    isBorder = true,
    isBackground = true,
  } = props;

  const theme = useTheme();

  const modules = {
    toolbar: [
      // Top row: Text formatting, color, font controls, links, lists, alignment
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }],
      [{ font: [] }],
      [{ size: [] }],
      ["link", "image"],
      [{ list: "bullet" }, { list: "ordered" }],
      [
        { align: "left" },
        { align: "center" },
        { align: "right" },
        { align: "justify" },
      ],
      // Bottom row: Alignment (duplicated), indentation, clear formatting
      [
        { align: "left" },
        { align: "center" },
        { align: "right" },
        { align: "justify" },
      ],
      [{ indent: "-1" }, { indent: "+1" }],
      ["clean"],
    ],
  };

  const formats = [
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "align",
    "color",
    "background",
    "font",
    "size",
    "indent",
    "link",
    "image",
  ];

  return (
    <Box
      sx={{
        border: isBorder ? "1.5px solid #9CA3AF" : "none",
        borderRadius: "8px",
        overflow: "hidden",
        "& .ql-toolbar": {
          border: "none",
          borderBottom: isBorder ? "1px solid #e0e0e0" : "none",
          backgroundColor: isBackground ? "#fff" : "#52525B",
          color: isBackground ? theme.palette.primary.main : "inherit",
          display: "flex",
          flexWrap: "wrap",
          gap: "4px",
          padding: "8px 12px",
          "& .ql-stroke": {
            stroke: isBackground
              ? "theme.palette.primary.main"
              : "currentColor",
          },
          "& .ql-fill": {
            fill: isBackground ? "theme.palette.primary.main" : "currentColor",
          },
          "& .ql-picker-label": {
            color: isBackground ? theme.palette.primary.main : "inherit",
          },
          "& .ql-picker-options": {
            backgroundColor: "theme.palette.primary.main",
            color: "#000",
          },
          "& .ql-formats": {
            display: "flex",
            alignItems: "center",
            gap: "2px",
          },
        },
        "& .ql-container": {
          border: "none",
          "& .ql-editor": {
            minHeight: height,
            fontSize: "16px",
            lineHeight: 1.6,
            padding: "12px 16px",
          },
        },
      }}
    >
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
      />
    </Box>
  );
};

export default TextEditorField;
