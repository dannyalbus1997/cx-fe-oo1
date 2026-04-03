"use client";

import React, { JSX, ReactNode, useState } from "react";
import isString from "lodash/isString";
import { useDropzone } from "react-dropzone";
import { styled, Theme, useTheme } from "@mui/material/styles";
import {
  Box,
  Typography,
  Stack,
  LinearProgress,
  Button,
  TypographyOwnProps,
  Avatar,
} from "@mui/material";
import PhotoIcon from "@mui/icons-material/Photo";
import UploadFolderIcon from "../icons/UploadFolderIcon";
import { AddSquareIcon, DocumentUploadIcon } from "../icons";
import { th } from "date-fns/locale";

const DropZoneStyle = styled("div")(({ theme }: any) => ({
  outline: "none",
  overflow: "hidden",
  position: "relative",
  padding: theme.spacing(5, 1),
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create("padding"),
  backgroundColor: theme.palette.background.neutral,
  border: `1px solid ${theme.palette.primary.lighter}`,
  "&:hover": { opacity: 0.72, cursor: "pointer" },
}));

interface UploadSingleFileProps {
  file: File;
  error?: boolean;
  dragText?: string;
  onChange?: (file: File) => void;
  showIcon?: ReactNode;
  sx?: object;
  showUploadButton?: boolean;
  dragTextVariant: TypographyOwnProps["variant"];
  dragTextColor?: string;
  buttonVariant?: boolean;
  upLoadFileIcon?: ReactNode;
  maxFileSize?: number;
}

export default function UploadSingleFile({
  error = false,
  file,
  sx,
  onChange = (data: File) => data,
  dragText,
  dragTextVariant,
  dragTextColor,
  showUploadButton,
  showIcon = true,
  buttonVariant = false,
  upLoadFileIcon = <UploadFolderIcon />,
  maxFileSize,
  ...other
}: UploadSingleFileProps): JSX.Element {
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const theme: Theme = useTheme();

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      multiple: false,
      onDropAccepted,
      disabled: isUploading,
      ...other,
    });
  const isStringFile = typeof file === "string";
  const isImage = isStringFile
    ? /\.(jpe?g|png|gif|bmp|webp|svg)$/i.test(file)
    : file?.type?.includes("image");

  const isVideo = isStringFile
    ? /\.(mp4|mov|avi|mkv|webm|mp3)$/i.test(file)
    : file?.type?.includes("video") || file?.type?.includes("audio");

  function onDropAccepted(files: File[]) {
    const uploadedFile = files[0];
    onChange(uploadedFile);
    startUploadSimulation();
  }

  function startUploadSimulation() {
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(
      () => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10; // Increment by 10%
        });
      },
      isVideo ? 250 : 200,
    ); // Simulate upload progress every 300ms
  }

  const isOtherFile = !isImage && !isVideo && file; // Check if the file is not an image or video

  return (
    <Box sx={{ width: "100%", ...sx }}>
      <DropZoneStyle
        {...getRootProps()}
        sx={{
          ...(isDragActive && { opacity: 0.72 }),
          ...((isDragReject || error) && {
            color: "error.main",
            borderColor: "error.light",
            bgcolor: "error.lighter",
          }),
          ...(file && { padding: "12% 0" }),
        }}
      >
        <input {...getInputProps()} />
        <Stack alignItems="center" justifyContent="center">
          {showIcon && upLoadFileIcon}

          {!isUploading ? (
            <Box sx={{ display: "contents" }}>
              <Typography
                gutterBottom
                variant={dragTextVariant}
                color={dragTextColor}
              >
                {dragText}
              </Typography>
              {showUploadButton && (
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={
                    <DocumentUploadIcon fill={theme.palette.common.white} />
                  }
                  sx={{
                    backgroundColor: "primary.main",
                    textTransform: "none",
                    padding: "8px 16px",
                    borderRadius: "8px",
                  }}
                >
                  Browse Files
                </Button>
              )}
              {buttonVariant && (
                <Button
                  variant="text"
                  color="primary"
                  startIcon={<AddSquareIcon />}
                  sx={{
                    textTransform: "none",
                    padding: "8px 16px",
                    borderRadius: "8px",
                  }}
                >
                  browse
                </Button>
              )}
            </Box>
          ) : (
            <Typography gutterBottom variant="subtitle2">
              <Typography
                variant="subtitle1"
                component="span"
                color={theme.palette.grey[600]}
              >
                Uploading
              </Typography>
            </Typography>
          )}
        </Stack>
        {isImage && !isUploading && (
          <Avatar
            alt="file preview"
            src={isString(file) ? file : URL.createObjectURL(file)}
            style={{
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              borderRadius: ".4rem",
              position: "absolute",
              backgroundColor: "background.paper",
              width: "100%",
              height: "100%",
            }}
          />
        )}

        {isVideo && !isUploading && (
          <Box
            sx={{
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              borderRadius: ".4rem",
              position: "absolute",
              backgroundColor: "background.paper",
            }}
          >
            <video width="100%" height="100%" controls>
              <source src={isString(file) ? file : URL.createObjectURL(file)} />
            </video>
          </Box>
        )}

        {/* Folder icon for other files */}
        {isOtherFile && !isUploading && (
          <Box
            sx={{
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
              borderRadius: ".4rem",
              position: "absolute",
              backgroundColor: "background.paper",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <UploadFolderIcon />
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", flexShrink: 0 }}
              >
                Success
              </Typography>
            </Box>
          </Box>
        )}
      </DropZoneStyle>

      {/* Upload progress bar */}
      {isUploading && (
        <Box sx={{ mt: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
          <PhotoIcon
            sx={{ color: "success.main", width: "50px", height: "70px" }}
          />
          <Box sx={{ width: "100%" }}>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", flexShrink: 0 }}
            >
              {file?.name || "Uploading"}
            </Typography>
            <LinearProgress
              variant="determinate"
              color="success"
              value={uploadProgress}
              sx={{ flexGrow: 1, height: 6, borderRadius: 2 }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}
