"use client";
import { Box, FormHelperText, Stack } from "@mui/material";
import { JSX } from "react";
import { MAX_FILES_SIZE } from "@shared/utils";
import { UploadSingleFile } from "../../upload-file";
import { CustomLabel } from "../../custom-label";
import { UploadFolderIcon } from "../../icons";
import { UploadSingleFileFieldPropsI } from "./UploadSingleFileField.interface";

export default function UploadSingleFileField(
  props: UploadSingleFileFieldPropsI,
): JSX.Element {
  const {
    name,
    label,
    supportedFormats,
    required = false,
    showIcon,
    dragTextColor,
    dragTextVariant,
    buttonVariant = false,
    upLoadFileIcon = <UploadFolderIcon />,
    maxFileSize = MAX_FILES_SIZE.GLOBAL_MAX_SIZE,
    otherTitle = false,
    error,
    value,
    onChangeHandler,
    ...other
  } = props;

  const hasError = Boolean(error) && !value;

  return (
    <>
      <Stack gap="0.6rem">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          {otherTitle && otherTitle}
        </Box>
        <UploadSingleFile
          file={value}
          error={hasError}
          onChange={onChangeHandler}
          dragTextVariant={dragTextVariant}
          dragTextColor={dragTextColor}
          buttonVariant={buttonVariant}
          upLoadFileIcon={upLoadFileIcon}
          maxFileSize={maxFileSize}
          {...other}
        />
        <FormHelperText error>{error?.message}</FormHelperText>
      </Stack>
    </>
  );
}
