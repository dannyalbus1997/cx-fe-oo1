"use client";

import { Box, Stack, Typography } from "@mui/material";
import { UploadFileForSlide } from "@root/components/rhf";
import { FormProvider, useForm } from "react-hook-form";

export default function TabsPage() {
  const methods = useForm({
    defaultValues: {
      file: null,
    },
  });

  const { handleSubmit } = methods;

  const onSubmit = () => {
    // console.log("Selected File:", data.file);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="textMd"
        sx={{ mt: 2, mb: 5, color: "text.primary", fontWeight: 800 }}
      >
        Upload File component
      </Typography>

      <FormProvider {...methods}>
        <Box sx={{ mt: 2 }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ p: 3 }}>
            <Stack direction="row" spacing={2}>
              <UploadFileForSlide
                name="file"
                label="Upload File"
                labelText="Drop your Excel file here"
                subLabelText="Max size: 10MB • Supported: XLSX"
                accept="image/*,video/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel"
              />
            </Stack>
            <button
              type="submit"
              style={{
                marginTop: 20,
                padding: "10px 20px",
                background: "#070C0A",
                color: "#fff",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
              }}
            >
              Submit
            </button>
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
}
