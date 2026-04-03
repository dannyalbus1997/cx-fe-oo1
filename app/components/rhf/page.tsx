"use client";

import { Box, Button, Divider, Typography, useTheme } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import {
  CitySelect,
  CountrySelect,
  CustomSwitch,
  CustomTimePicker,
  FilesUpload,
  FormProvider,
  PreviewTimePicker,
  RhfCheckbox,
  RhfDatePicker,
  RHFDateRangePicker,
  RHFMultiCheckbox,
  RHFOnlyTimePicker,
  RHFRadioButton,
  RHFRadioGroup,
  RHFTextField,
  RhfTimePicker,
  SearchableSelect,
  SearchableSelectMultiple,
  SignaturePad,
  StateSelect,
  StaticDatePickerLandscape,
  TextEditor,
  UploadFileForSlide,
  UploadFileWithPreview
} from "@root/components";
import { useForm } from "react-hook-form";

// Dummy options for selects
const roleOptions = [
  { _id: "1", label: "Admin" },
  { _id: "2", label: "User" },
  { _id: "3", label: "Editor" },
  { _id: "4", label: "Viewer" },
];

const statusOptions = [
  { _id: "1", label: "Active" },
  { _id: "2", label: "Inactive" },
  { _id: "3", label: "Pending" },
];

const radioOptions = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

const checkboxOptions = [
  { value: "check1", label: "Checkbox 1" },
  { value: "check2", label: "Checkbox 2" },
  { value: "check3", label: "Checkbox 3" },
  { value: "check4", label: "Checkbox 4" },
];

export default function RHFPage() {
  const theme = useTheme();
  const methods = useForm({
    defaultValues: {
      textField: "",
      emailField: "",
      numberField: "",
      passwordField: "",
      searchableSelect: null,
      searchableSelectMultiple: [],
      datePicker: null,
      timePicker: null,
      onlyTimePicker: null,
      customTimePicker: null,
      previewTimePicker: null,
      dateRangePicker: null,
      staticDatePicker: null,
      checkbox: false,
      multiCheckbox: [],
      radioGroup: "",
      radioButton: "",
      customSwitch: false,
      uploadFile: null,
      filesUpload: [],
      uploadFileForSlide: null,
      textEditor: "",
      signaturePad: null,
      country: null,
      state: null,
      city: null,
    },
  });

  const { handleSubmit, watch } = methods;

  const onSubmit = () => {
    // console.log("Form Data:", data);
    alert("Form submitted! Check console for data.");
  };

  const formValues = watch();

  return (
    <Box sx={{ p: 3, bgcolor: "background.default" }}>
      <Typography
        variant="h5"
        sx={{ mb: 3, fontWeight: 600, color: "text.primary" }}
      >
        React Hook Form Components
      </Typography>

      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <Grid2 container spacing={3}>
          {/* Text Fields Section */}
          <Grid2 size={{ xs: 12 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Text Fields
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField name="textField" label="Text Field" required />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="emailField"
              label="Email Field"
              type="email"
              required
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="numberField"
              label="Number Field"
              type="number"
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFTextField
              name="passwordField"
              label="Password Field"
              type="password"
            />
          </Grid2>

          {/* Select Fields Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Select Fields
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <SearchableSelect
              name="searchableSelect"
              label="Searchable Select "
              options={roleOptions}
              required
              getOptionLabel={(option) => option.label}
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <SearchableSelectMultiple
              name="searchableSelectMultiple"
              label="Searchable Select Multiple"
              options={statusOptions}
              getOptionLabel={(option) => option.label}
            />
          </Grid2>

          {/* Note: SearchableSelectAsync and SearchableSelectAsyncMultiple require apiQuery prop */}
          {/* They are available but need API setup to work properly */}
          {/* Example usage:
            <SearchableSelectAsync
              name="asyncSelect"
              label="Async Select"
              apiQuery={useLazyQuery(...)}
            />
          */}

          {/* Date & Time Pickers Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Date & Time Pickers
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RhfDatePicker name="datePicker" label="Date Picker" required />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFDateRangePicker
              name="dateRangePicker"
              label="Date Range Picker"
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <StaticDatePickerLandscape
              name="staticDatePicker"
              label="Static Date Picker"
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RhfTimePicker name="timePicker" label="Time Picker" required />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFOnlyTimePicker
              name="onlyTimePicker"
              label="Only Time Picker"
              required
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <CustomTimePicker
              name="customTimePicker"
              label="Custom Time Picker"
              required
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <PreviewTimePicker
              name="previewTimePicker"
              label="Preview Time Picker"
            />
          </Grid2>

          {/* Checkbox & Radio Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Checkbox & Radio
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RhfCheckbox name="checkbox" label="Single Checkbox" />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFMultiCheckbox
              name="multiCheckbox"
              label="Multi Checkbox"
              options={checkboxOptions}
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFRadioGroup
              name="radioGroup"
              label="Radio Group"
              options={radioOptions}
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <RHFRadioButton name="radioButton" label="Radio Button" />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <CustomSwitch name="customSwitch" label="Custom Switch" />
          </Grid2>

          {/* File Upload Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              File Uploads
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <UploadFileWithPreview
              name="uploadFile"
              label="Upload File With Preview"
              accept={{
                "image/jpeg": [".jpeg", ".jpg"],
                "image/png": [".png"],
                "application/pdf": [".pdf"],
              }}
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <FilesUpload
              name="filesUpload"
              label="Files Upload (Multiple)"
              limit={5}
            />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <UploadFileForSlide
              name="uploadFileForSlide"
              label="Upload File For Slide"
            />
          </Grid2>

          {/* Location Selects Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Location Selects
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 4 }}>
            <CountrySelect name="country" required />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 4 }}>
            <StateSelect name="state" countryFieldName="country" required />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 4 }}>
            <CitySelect
              name="city"
              countryFieldName="country"
              stateFieldName="state"
              required
            />
          </Grid2>

          {/* Rich Text & Signature Section */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: 600, color: "text.primary" }}
            >
              Rich Text & Signature
            </Typography>
            <Divider sx={{ mb: 2, borderColor: "divider" }} />
          </Grid2>

          <Grid2 size={{ xs: 12 }}>
            <TextEditor name="textEditor" label="Text Editor" />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <SignaturePad
              name="signaturePad"
              label="Signature Pad"
              defaultImage={null}
            />
          </Grid2>

          {/* Submit Button */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 3 }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "primary.main",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                Submit Form
              </Button>
              <Button
                type="button"
                variant="outlined"
                size="large"
                onClick={() => methods.reset()}
                sx={{
                  borderColor: "primary.main",
                  color: "primary.main",
                  "&:hover": {
                    borderColor: "primary.dark",
                    color: "primary.dark",
                    bgcolor: "primary.50",
                  },
                }}
              >
                Reset Form
              </Button>
            </Box>
          </Grid2>

          {/* Form Values Display */}
          <Grid2 size={{ xs: 12 }} sx={{ mt: 3 }}>
            <Box
              sx={{
                p: 2,
                bgcolor: "background.paper",
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 1,
                maxHeight: 300,
                overflow: "auto",
              }}
            >
              <Typography
                variant="h6"
                sx={{ mb: 1, fontWeight: 600, color: "text.primary" }}
              >
                Current Form Values:
              </Typography>
              <Box
                component="pre"
                sx={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "text.secondary",
                 
                }}
              >
                {JSON.stringify(formValues, null, 2)}
              </Box>
            </Box>
          </Grid2>
        </Grid2>
      </FormProvider>
    </Box>
  );
}
