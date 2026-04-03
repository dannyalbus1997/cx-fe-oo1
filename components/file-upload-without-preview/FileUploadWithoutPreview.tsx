"use client";
import { useRef, forwardRef, useImperativeHandle } from "react";
import { useFormContext } from "react-hook-form";
import { Stack, FormHelperText } from "@mui/material";
import { FileUploadProps } from "./file-upload-interface";

const FileUploadWithoutPreview = forwardRef<HTMLInputElement, FileUploadProps>(
  ({ name, accept, disabled, direction = "column" }, ref) => {
    const {
      register,
      setValue,
      trigger,
      formState: { errors },
    } = useFormContext();

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    useImperativeHandle(
      ref,
      () => fileInputRef.current as HTMLInputElement,
      [],
    );

    return (
      <div>
        <Stack direction={direction} alignItems="start" spacing={1.6}>
          <input
            {...register(name)}
            ref={(el) => {
              fileInputRef.current = el;
              if (typeof ref === "function") {
                ref(el);
              } else if (ref) {
                (
                  ref as React.MutableRefObject<HTMLInputElement | null>
                ).current = el;
              }
            }}
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={(event) => {
              const selectedFile = event.target.files?.[0] || null;
              setValue(name, selectedFile);
              trigger(name);
            }}
            style={{ display: "none" }}
          />
        </Stack>

        {errors[name] && (
          <FormHelperText sx={{ px: 2, display: "block" }} error>
            {errors[name]?.message as string}
          </FormHelperText>
        )}
      </div>
    );
  },
);
export default FileUploadWithoutPreview;
