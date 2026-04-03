import { TypographyOwnProps } from "@mui/material";
import { JSX } from "react";

export interface UploadSingleFileFieldPropsI {
  name: string;
  label?: string;
  supportedFormats?: string;
  showUploadButton?: boolean;
  showIcon?: boolean;
  required?: boolean;
  dragText?: string;
  dragTextColor?: string;
  dragTextVariant?: TypographyOwnProps["variant"];
  accept: Record<string, string[]>;
  buttonVariant?: boolean;
  upLoadFileIcon?: JSX.Element;
  disabled?: boolean;
  previewImage?: any;
  maxFileSize?: number;
  otherTitle?: any;
  error?: any;
  value?: any;
  onChangeHandler?: (...file: any) => void;
  onBlurHandler?: (...file: any) => void;
}
